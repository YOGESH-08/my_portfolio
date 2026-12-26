import { Tilt } from "@/components/Tilt"
import { certifications, skills } from "@/lib/resume"

export function Skills() {
  return (
    <section id="skills" className="wrap">
      <Tilt><h2>Skills</h2></Tilt>
      <dl className="skills">
        {skills.map(([group, items]) => (
          <Tilt key={group}>
            <div><dt>{group}</dt><dd><ul className="tags">{items.split(/, (?![^(]*\))/).map((s) => <li key={s}>{s}</li>)}</ul></dd></div>
          </Tilt>
        ))}
      </dl>
      <Tilt className="certs">
        <h3>Certifications</h3>
        <ul>
          {certifications.map((c) => (
            <li key={c.name}>
              {c.href ? <a href={c.href} target="_blank" rel="noreferrer">{c.name}</a> : c.name}
              <span className="muted">{c.by}, {c.date}</span>
            </li>
          ))}
        </ul>
      </Tilt>
    </section>
  )
}
