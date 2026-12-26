import { Tilt } from "@/components/Tilt"

export function About() {
  return (
    <section id="about" className="wrap about">
      <Tilt className="about-panel">
        <p className="statement">
          I study Information Technology at VIT, Vellore, and <em>lead web development at CodeChef-VIT</em>. My focus is <em>concurrent backend systems</em> that stay reliable under load.
        </p>
        <p className="study">
          B.Tech in Information Technology, 2024 to 2028. <mark>CGPA 9.13 out of 10</mark>
        </p>
      </Tilt>
    </section>
  )
}
