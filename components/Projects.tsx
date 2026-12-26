"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { Tilt } from "@/components/Tilt"
import { Rich } from "@/components/Rich"
import { projects } from "@/lib/resume"

const BEAT = "h42l7-7 7 7h12l5 9 9-62 10 78 7-25h14l10-13 11 13h26"
const ECG = `M0 100${BEAT}${BEAT}${BEAT}`

function Picture({ id }: { id: string }) {
  if (id === "papers")
    return (
      <div className="sheets" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="sheet"><i /><i /><i /><i /><i /></div>
        ))}
      </div>
    )
  if (id === "jilla")
    return (
      <Image
        className="shot"
        src="/fixmyjilla.jpg"
        alt="FixMyJilla home page: “Broken street? Put it on the map.” beside a pothole photo the AI has marked as a pothole"
        width={1400}
        height={875}
        sizes="(max-width: 800px) 85vw, 42vw"
      />
    )
  if (id === "mcp")
    return (
      // The token bucket: 30 tokens, spent by requests and refilled over time.
      <div className="bucket" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.09}s` }} />)}
      </div>
    )
  if (id === "cookoff")
    return (
      <svg viewBox="0 0 480 300" className="pipeline" aria-hidden="true">
        {[60, 150, 240].map((y, i) => {
          const d = `M60 150H150C220 150 200 ${y} 270 ${y}S350 150 420 150`
          return (
            <g key={y}>
              <path d={d} />
              {[0, 1].map((n) => (
                <circle key={n} r="6">
                  <animateMotion dur="3.6s" begin={`${-(i * 0.6 + n * 1.8)}s`} repeatCount="indefinite" path={d} />
                </circle>
              ))}
              <rect x="232" y={y - 22} width="76" height="44" rx="10" />
              <text x="270" y={y + 5}>worker</text>
            </g>
          )
        })}
        <rect x="22" y="126" width="76" height="48" rx="10" /><text x="60" y="155">API</text>
        <rect x="382" y="126" width="76" height="48" rx="10" /><text x="420" y="155">verdict</text>
      </svg>
    )
  return (
    <svg viewBox="0 0 480 200" className="ecg" aria-hidden="true">
      <path d={ECG} /><path d={ECG} /><path d={ECG} pathLength={1} />
    </svg>
  )
}

function Card({ project, index, progress }: { project: (typeof projects)[number]; index: number; progress: MotionValue<number> }) {
  const step = 1 / (projects.length - 1)
  const at = index * step
  // Clamped keyframes: swing in from below, sit flat, then fall back into depth.
  const keys = [at - step, at, at + step]
  const rotateX = useTransform(progress, keys, [index ? -32 : 0, 0, index < projects.length - 1 ? 16 : 0])
  const z = useTransform(progress, keys, [index ? -260 : 0, 0, index < projects.length - 1 ? -320 : 0])
  const y = useTransform(progress, [at, at + step], ["0%", index < projects.length - 1 ? "-9%" : "0%"])

  return (
    <div className="slot">
      <motion.article className={`card ${project.id}`} style={{ rotateX, z, y, transformPerspective: 1300 }}>
        <div className="card-text">
          <h3>{project.name}</h3>
          <p className="period">{project.period}</p>
          {project.points.map((point) => <p key={point}><Rich text={point} /></p>)}
          <ul className="tags">{project.tech.split(/, (?![^(]*\))/).map((t) => <li key={t}>{t}</li>)}</ul>
          {project.links.length > 0 && (
            <div className="actions">
              {project.links.map(([name, href]) => (
                <a key={href} href={href} target="_blank" rel="noreferrer">{name}</a>
              ))}
            </div>
          )}
        </div>
        <Picture id={project.id} />
      </motion.article>
    </div>
  )
}

export function Projects() {
  const deck = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] })
  return (
    <section id="projects">
      <div className="wrap projects-title"><Tilt><h2>Projects</h2></Tilt></div>
      <div ref={deck} className="deck">
        {projects.map((project, i) => (
          <Card key={project.id} project={project} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
