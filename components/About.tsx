"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-8 md:flex-row md:items-start"
      >
        <div className="flex-1 space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            I&apos;m a B.Tech Information Technology student at Vellore Institute of Technology with a strong interest in high-performance backend systems, concurrent microservices, and modern cloud architectures. I focus on building reliable, queue-driven systems, solid API structures, and secure user flows.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">B.Tech in Information Technology</h3>
                  <p className="text-sm text-muted-foreground">Vellore Institute of Technology · Vellore, India</p>
                  <p className="text-sm text-muted-foreground">Jul. 2024 - Jul. 2028 | Pre‑Final Year | CGPA: 9.13 / 10</p>
                </div>
                <div>
                  <h3 className="font-semibold">Senior Secondary (AISSCE)</h3>
                  <p className="text-sm text-muted-foreground">CBSE Board</p>
                  <p className="text-sm text-muted-foreground">2023 - 2024 | Score: 90.2%</p>
                </div>
                <div>
                  <h3 className="font-semibold">Secondary (AISSE)</h3>
                  <p className="text-sm text-muted-foreground">CBSE Board</p>
                  <p className="text-sm text-muted-foreground">2021 - 2022 | Score: 96.4%</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">Strong foundation in programming</h3>
                  <p className="text-sm text-muted-foreground">
                    Comfortable with Go, TypeScript/JavaScript, Python, SQL, C, C++, and Java. I use them to write microservices, real-time sync backends, and full-stack platforms.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">Learning by building</h3>
                  <p className="text-sm text-muted-foreground">
                    I prefer learning tools by actually shipping things—this portfolio and the projects below
                    are all small steps in that direction.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
