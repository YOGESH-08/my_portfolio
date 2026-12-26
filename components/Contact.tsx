import { Tilt } from "@/components/Tilt"
import { links } from "@/lib/resume"

export function Contact() {
  return (
    <footer id="contact" className="wrap contact">
      <Tilt>
        <h2>Let’s build something</h2>
        <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="actions">
          <a className="button" href="/resume.pdf" target="_blank">Résumé</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="tel:+919786409506">+91 97864 09506</a>
        </div>
      </Tilt>
    </footer>
  )
}
