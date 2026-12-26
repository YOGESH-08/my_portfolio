import { Tilt } from "@/components/Tilt"
import { Rich } from "@/components/Rich"
import { experience } from "@/lib/resume"

export function Experience() {
  return (
    <section id="experience" className="wrap">
      <Tilt><h2>Experience</h2></Tilt>
      {experience.map((job) => (
        <Tilt key={job.org} className="job">
          <article>
            <div>
              <h3>{job.role}</h3>
              <p>{job.href ? <a href={job.href} target="_blank" rel="noreferrer">{job.org}</a> : job.org}</p>
              <p className="muted">{job.period}<br />{job.place}</p>
            </div>
            <ul>{job.points.map((point) => <li key={point}><Rich text={point} /></li>)}</ul>
          </article>
        </Tilt>
      ))}
    </section>
  )
}
