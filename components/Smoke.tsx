"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

/**
 * Full-page smoke: a small GPU fluid simulation (velocity, pressure, dye).
 * The hero portrait is drawn in the same shader so it can form out of, and
 * dissolve back into, the smoke. The DOM <img> stays as the fallback.
 */

const VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const HEAD = /* glsl */ `
precision highp float;
varying vec2 vUv;
`

const SPLAT = HEAD + /* glsl */ `
uniform sampler2D uSrc; uniform vec2 uPoint; uniform vec3 uValue; uniform float uRadius; uniform float uAspect;
void main() {
  vec2 d = vUv - uPoint; d.x *= uAspect;
  gl_FragColor = vec4(texture2D(uSrc, vUv).xyz + uValue * exp(-dot(d, d) / uRadius), 1.0);
}`

const ADVECT = HEAD + /* glsl */ `
uniform sampler2D uVel; uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uDt; uniform float uDecay; uniform vec2 uWind;
void main() {
  vec2 back = vUv - uDt * (texture2D(uVel, vUv).xy + uWind) * uTexel;
  gl_FragColor = vec4(texture2D(uSrc, back).xyz / (1.0 + uDecay * uDt), 1.0);
}`

const CURL = HEAD + /* glsl */ `
uniform sampler2D uVel; uniform vec2 uTexel;
void main() {
  float l = texture2D(uVel, vUv - vec2(uTexel.x, 0.0)).y, r = texture2D(uVel, vUv + vec2(uTexel.x, 0.0)).y;
  float b = texture2D(uVel, vUv - vec2(0.0, uTexel.y)).x, t = texture2D(uVel, vUv + vec2(0.0, uTexel.y)).x;
  gl_FragColor = vec4(0.5 * (r - l - t + b), 0.0, 0.0, 1.0);
}`

const VORTICITY = HEAD + /* glsl */ `
uniform sampler2D uVel; uniform sampler2D uCurl; uniform vec2 uTexel; uniform float uDt;
void main() {
  float l = abs(texture2D(uCurl, vUv - vec2(uTexel.x, 0.0)).x), r = abs(texture2D(uCurl, vUv + vec2(uTexel.x, 0.0)).x);
  float b = abs(texture2D(uCurl, vUv - vec2(0.0, uTexel.y)).x), t = abs(texture2D(uCurl, vUv + vec2(0.0, uTexel.y)).x);
  float c = texture2D(uCurl, vUv).x;
  vec2 f = vec2(t - b, l - r); f = f / (length(f) + 1e-4) * c * 16.0;
  gl_FragColor = vec4(clamp(texture2D(uVel, vUv).xy + f * uDt, -400.0, 400.0), 0.0, 1.0);
}`

const DIVERGENCE = HEAD + /* glsl */ `
uniform sampler2D uVel; uniform vec2 uTexel;
void main() {
  float l = texture2D(uVel, vUv - vec2(uTexel.x, 0.0)).x, r = texture2D(uVel, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uVel, vUv - vec2(0.0, uTexel.y)).y, t = texture2D(uVel, vUv + vec2(0.0, uTexel.y)).y;
  gl_FragColor = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`

const PRESSURE = HEAD + /* glsl */ `
uniform sampler2D uPrs; uniform sampler2D uDiv; uniform vec2 uTexel;
void main() {
  float l = texture2D(uPrs, vUv - vec2(uTexel.x, 0.0)).x, r = texture2D(uPrs, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uPrs, vUv - vec2(0.0, uTexel.y)).x, t = texture2D(uPrs, vUv + vec2(0.0, uTexel.y)).x;
  gl_FragColor = vec4((l + r + b + t - texture2D(uDiv, vUv).x) * 0.25, 0.0, 0.0, 1.0);
}`

const PROJECT = HEAD + /* glsl */ `
uniform sampler2D uPrs; uniform sampler2D uVel; uniform vec2 uTexel;
void main() {
  float l = texture2D(uPrs, vUv - vec2(uTexel.x, 0.0)).x, r = texture2D(uPrs, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uPrs, vUv - vec2(0.0, uTexel.y)).x, t = texture2D(uPrs, vUv + vec2(0.0, uTexel.y)).x;
  gl_FragColor = vec4(texture2D(uVel, vUv).xy - 0.5 * vec2(r - l, t - b), 0.0, 1.0);
}`

const FINAL = HEAD + /* glsl */ `
uniform sampler2D uDye; uniform sampler2D uVel; uniform sampler2D uPhoto;
uniform vec2 uDyeTexel; uniform vec4 uRect; uniform vec2 uTilt;
uniform float uAspect; uniform float uTime; uniform float uDissolve; uniform float uStrength; uniform float uHasPhoto;
uniform vec3 uBg; uniform vec3 uSmokeA; uniform vec3 uSmokeB;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= 0.5; }
  return s / 0.9375;
}

void main() {
  vec2 vel = texture2D(uVel, vUv).xy;
  vec2 q = vec2(vUv.x * uAspect, vUv.y);
  float n = fbm(q * 3.2 - vel * 0.002 + vec2(uTime * 0.03, -uTime * 0.05));

  vec2 dye = texture2D(uDye, vUv).xy;
  float dx = dot(texture2D(uDye, vUv + vec2(uDyeTexel.x * 2.0, 0.0)).xy - texture2D(uDye, vUv - vec2(uDyeTexel.x * 2.0, 0.0)).xy, vec2(1.0));
  float dy = dot(texture2D(uDye, vUv + vec2(0.0, uDyeTexel.y * 2.0)).xy - texture2D(uDye, vUv - vec2(0.0, uDyeTexel.y * 2.0)).xy, vec2(1.0));
  float light = clamp(0.5 + dot(vec2(dx, dy), vec2(-0.5, 0.7)) * -0.9, 0.0, 1.0);

  float total = dye.x + dye.y;
  float density = smoothstep(0.02, 1.0, 1.0 - exp(-total * 1.7)) * mix(0.35, 1.25, smoothstep(0.25, 0.75, n));
  vec3 smoke = mix(uSmokeA, uSmokeB, dye.y / (total + 1e-3));
  smoke = mix(smoke * 0.86, mix(smoke, vec3(1.0), 0.35), light);

  vec3 col = uBg;
  float mask = 0.0;

  if (uHasPhoto > 0.5) {
    vec2 p = (vUv - uRect.xy) / uRect.zw - 0.5;
    p /= 1.0 + dot(p, uTilt);
    p += 0.5;
    if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0) {
      // Solid around the figure, eaten away by noise towards the edges.
      vec2 c = max(abs(p - vec2(0.5, 0.52)) - vec2(0.2, 0.27), 0.0) / vec2(0.3, 0.21);
      float k = 1.0 - smoothstep(0.1, 1.0, length(c));
      float wisps = fbm(q * 5.0 + vec2(-uTime * 0.04, uTime * 0.03)) - 0.5;
      mask = smoothstep(0.3, 0.62, k + wisps * 1.5 * (1.0 - k * 0.75) - uDissolve * 1.5) * smoothstep(0.0, 0.3, k);
      vec2 warp = (vec2(n, wisps + 0.5) - 0.5) * (0.10 * (1.0 - k) + 0.22 * uDissolve);
      col = mix(col, texture2D(uPhoto, clamp(p + warp, 0.0, 1.0)).rgb, mask);
    }
  }

  col = mix(col, smoke, clamp(density * uStrength * (1.0 - 0.86 * mask), 0.0, 1.0));
  col += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
  gl_FragColor = vec4(col, 1.0);
}`

const THEMES = {
  light: { bg: "#dbe6e4", a: "#6fa8d6", b: "#4f927a", strength: 0.9 },
  dark: { bg: "#08120e", a: "#7faed3", b: "#2c6f52", strength: 0.7 },
}

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

type Uniforms = Record<string, THREE.IUniform>

export function Smoke() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, depth: false, stencil: false })
    } catch {
      return // no WebGL: the plain photo and background remain
    }
    renderer.autoClear = false
    el.appendChild(renderer.domElement)

    const root = document.documentElement
    const initial = root.classList.contains("dark") ? THEMES.dark : THEMES.light
    const scene = new THREE.Scene()
    const camera = new THREE.Camera()
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
    const quad = new THREE.Mesh(geometry)
    quad.frustumCulled = false
    scene.add(quad)

    const material = (fragmentShader: string, uniforms: Uniforms) =>
      new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false })
    const u = (value: unknown = null) => ({ value })

    const texel = { value: new THREE.Vector2() }
    const mats = {
      splat: material(SPLAT, { uSrc: u(), uPoint: u(new THREE.Vector2()), uValue: u(new THREE.Vector3()), uRadius: u(0), uAspect: u(1) }),
      advect: material(ADVECT, { uVel: u(), uSrc: u(), uTexel: texel, uDt: u(0), uDecay: u(0), uWind: u(new THREE.Vector2()) }),
      curl: material(CURL, { uVel: u(), uTexel: texel }),
      vorticity: material(VORTICITY, { uVel: u(), uCurl: u(), uTexel: texel, uDt: u(0) }),
      divergence: material(DIVERGENCE, { uVel: u(), uTexel: texel }),
      pressure: material(PRESSURE, { uPrs: u(), uDiv: u(), uTexel: texel }),
      project: material(PROJECT, { uPrs: u(), uVel: u(), uTexel: texel }),
      final: material(FINAL, {
        uDye: u(), uVel: u(), uPhoto: u(), uDyeTexel: u(new THREE.Vector2()), uRect: u(new THREE.Vector4()),
        uTilt: u(new THREE.Vector2()), uAspect: u(1), uTime: u(0), uDissolve: u(1), uStrength: u(initial.strength), uHasPhoto: u(0),
        uBg: u(rgb(initial.bg)), uSmokeA: u(rgb(initial.a)), uSmokeB: u(rgb(initial.b)),
      }),
    }

    const target = (w: number, h: number) =>
      new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter })
    const pair = (w: number, h: number) => ({
      read: target(w, h),
      write: target(w, h),
      swap() { [this.read, this.write] = [this.write, this.read] },
      size(w: number, h: number) { this.read.setSize(w, h); this.write.setSize(w, h) },
      dispose() { this.read.dispose(); this.write.dispose() },
    })
    const vel = pair(2, 2), dye = pair(2, 2), prs = pair(2, 2)
    const curl = target(2, 2), div = target(2, 2)

    const pass = (mat: THREE.ShaderMaterial, out: THREE.WebGLRenderTarget | null) => {
      quad.material = mat
      renderer.setRenderTarget(out)
      renderer.render(scene, camera)
    }

    let width = 0, height = 0, aspect = 1, ratio = Math.min(window.devicePixelRatio, 1.5)
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h || (w === width && h === height)) return
      width = w; height = h; aspect = w / h
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h)
      const dims = (base: number): [number, number] =>
        aspect > 1 ? [Math.round(base * aspect), base] : [base, Math.round(base / aspect)]
      const s = dims(112), d = dims(320)
      vel.size(...s); prs.size(...s); curl.setSize(...s); div.setSize(...s); dye.size(...d)
      texel.value.set(1 / s[0], 1 / s[1])
      mats.final.uniforms.uDyeTexel.value.set(1 / d[0], 1 / d[1])
      mats.final.uniforms.uAspect.value = mats.splat.uniforms.uAspect.value = aspect
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(el)

    const splat = (field: typeof vel, x: number, y: number, a: number, b: number, radius: number) => {
      const s = mats.splat.uniforms
      s.uSrc.value = field.read.texture
      s.uPoint.value.set(x, y)
      s.uValue.value.set(a, b, 0)
      s.uRadius.value = radius
      pass(mats.splat, field.write)
      field.swap()
    }

    const slot = document.querySelector<HTMLElement>("[data-portrait]")
    let photo: THREE.Texture | undefined
    let photoAt = 0
    let dead = false
    new THREE.TextureLoader().load("/profile.jpg", (t) => {
      if (dead) return t.dispose()
      t.colorSpace = THREE.NoColorSpace
      photo = t
      photoAt = performance.now()
      mats.final.uniforms.uPhoto.value = t
      root.classList.add("smoke-on")
    })

    const pointer = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, moved: false }
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX / width
      pointer.y = 1 - e.clientY / height
      pointer.moved = true
    }
    window.addEventListener("pointermove", onMove, { passive: true })

    const start = performance.now()
    let frame = 0, last = start, lastScroll = window.scrollY
    let slow = 0
    const tilt = new THREE.Vector2()

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const raw = (now - last) / 1000
      last = now
      const dt = Math.min(raw, 1 / 20)
      const time = (now - start) / 1000

      // Drop resolution once if the device cannot keep up.
      if (time > 2 && ratio > 0.75) {
        slow = raw > 1 / 36 && raw < 1 ? slow + 1 : Math.max(0, slow - 1)
        if (slow > 25) { ratio = 0.75; slow = 0; width = 0; resize() }
      }

      const scroll = window.scrollY
      const scrolled = scroll - lastScroll
      lastScroll = scroll

      if (pointer.moved) {
        const dx = pointer.x - pointer.px, dy = pointer.y - pointer.py
        const speed = Math.min(Math.hypot(dx * aspect, dy), 0.2)
        splat(vel, pointer.x, pointer.y, dx * 1500, dy * 1500, 0.0022)
        splat(dye, pointer.x, pointer.y, speed * 2.2, speed * 0.6, 0.0016)
        pointer.px = pointer.x; pointer.py = pointer.y; pointer.moved = false
      }

      // Slow sources that keep smoke rising; they gather behind the portrait.
      const rect = slot?.getBoundingClientRect()
      const near = rect && rect.bottom > 0 ? 1 : 0
      const cx = near && rect ? (rect.left + rect.width / 2) / width : 0.5
      const span = near && rect ? rect.width / width : 0.9
      for (let i = 0; i < 3; i++) {
        const a = time * (0.22 + i * 0.07) + i * 2.1
        const x = cx + Math.sin(a) * span * 0.55
        const y = 0.08 + 0.12 * i + 0.08 * Math.cos(a * 1.3)
        splat(vel, x, y, Math.cos(a * 1.7) * 90 * dt, 150 * dt, 0.006)
        splat(dye, x, y, (i === 1 ? 0.15 : 1.35) * dt, (i === 1 ? 1.5 : 0.1) * dt, 0.008)
      }
      if (Math.abs(scrolled) > 1) {
        const push = THREE.MathUtils.clamp(scrolled, -90, 90)
        const x = 0.5 + 0.4 * Math.sin(time * 1.9)
        splat(vel, x, 0.5, Math.cos(time * 2.3) * push * 0.5, push * 0.8, 0.03)
        splat(dye, x, push > 0 ? 0.05 : 0.95, Math.abs(push) * 0.0016, Math.abs(push) * 0.0009, 0.02)
      }

      mats.curl.uniforms.uVel.value = vel.read.texture
      pass(mats.curl, curl)
      const v = mats.vorticity.uniforms
      v.uVel.value = vel.read.texture; v.uCurl.value = curl.texture; v.uDt.value = dt
      pass(mats.vorticity, vel.write); vel.swap()
      mats.divergence.uniforms.uVel.value = vel.read.texture
      pass(mats.divergence, div)
      mats.pressure.uniforms.uDiv.value = div.texture
      for (let i = 0; i < 14; i++) {
        mats.pressure.uniforms.uPrs.value = prs.read.texture
        pass(mats.pressure, prs.write); prs.swap()
      }
      mats.project.uniforms.uPrs.value = prs.read.texture
      mats.project.uniforms.uVel.value = vel.read.texture
      pass(mats.project, vel.write); vel.swap()

      const adv = mats.advect.uniforms
      adv.uDt.value = dt
      adv.uVel.value = adv.uSrc.value = vel.read.texture
      adv.uDecay.value = 0.35; adv.uWind.value.set(0, 0)
      pass(mats.advect, vel.write); vel.swap()
      adv.uVel.value = vel.read.texture
      adv.uSrc.value = dye.read.texture
      adv.uDecay.value = 0.5; adv.uWind.value.set(0, 3)
      pass(mats.advect, dye.write); dye.swap()

      const f = mats.final.uniforms
      const theme = root.classList.contains("dark") ? THEMES.dark : THEMES.light
      const ease = 1 - Math.exp(-raw * 8) // real time, so slow devices switch just as fast
      f.uBg.value.lerp(rgb(theme.bg), ease)
      f.uSmokeA.value.lerp(rgb(theme.a), ease)
      f.uSmokeB.value.lerp(rgb(theme.b), ease)
      const away = Math.min(scroll / (height * 0.9), 1)
      f.uStrength.value += (theme.strength * (1 - 0.55 * away) - f.uStrength.value) * ease

      if (rect && photo && near) {
        const y = height - rect.bottom
        f.uRect.value.set(rect.left / width, y / height, rect.width / width, rect.height / height)
        const intro = Math.min((now - photoAt) / 2200, 1)
        const leaving = THREE.MathUtils.clamp((-rect.top / rect.height - 0.05) / 0.6, 0, 1)
        f.uDissolve.value = Math.max(Math.pow(1 - intro, 2), leaving)
        tilt.set((pointer.x - 0.5) * 0.28, (pointer.y - 0.5) * 0.2)
        f.uTilt.value.lerp(tilt, 1 - Math.exp(-dt * 4))
        f.uHasPhoto.value = 1
      } else f.uHasPhoto.value = 0

      f.uTime.value = time
      f.uDye.value = dye.read.texture
      f.uVel.value = vel.read.texture
      pass(mats.final, null)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      dead = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("pointermove", onMove)
      root.classList.remove("smoke-on")
      Object.values(mats).forEach((m) => m.dispose())
      ;[vel, dye, prs, curl, div, geometry].forEach((r) => r.dispose())
      photo?.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="smoke" aria-hidden="true" />
}
