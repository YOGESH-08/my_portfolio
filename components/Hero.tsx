import Image from "next/image"
import { links } from "@/lib/resume"

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="portrait" data-portrait>
        <Image src="/profile.jpg" alt="Yogesh Kumar N, in a light blue shirt in front of green palms" fill priority sizes="(max-width: 800px) 90vw, 46vw" />
      </div>
      <div className="hero-text">
        <h1>
          <span className="rise"><span>Yogesh</span></span>{" "}
          <span className="rise"><span>Kumar N</span></span>
        </h1>
        <p className="lede">
          <strong>Full-stack developer and backend engineer.</strong> I build <mark>queue-driven services in Go</mark>, and the interfaces in front of them.
        </p>
        <div className="actions">
          <a className="button" href="/resume.pdf" target="_blank">Résumé</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${links.email}`}>Email</a>
        </div>
      </div>
    </header>
  )
}
