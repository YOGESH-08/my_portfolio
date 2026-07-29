"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] h-[480px] w-[480px] rounded-full bg-primary/15 blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[480px] w-[480px] rounded-full bg-accent/15 blur-[100px] animate-pulse-glow" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
          {/* Text side */}
          <div className="flex flex-col items-start gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2 text-sm"
            >
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-medium text-primary ring-1 ring-inset ring-primary/20">
                Pre‑Final Year Student
              </span>
              <span className="text-muted-foreground">Vellore Institute of Technology · India 🇮🇳</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            >
              Hi, I'm <span className="text-primary">Yogesh Kumar N</span>{" "}
              <span className="inline-block animate-wave origin-bottom-right">👋</span>
              <br />
              <span className="text-3xl sm:text-4xl md:text-[2.6rem] font-semibold bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground bg-clip-text text-transparent">
                Full‑Stack Developer & Backend Engineer
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-[640px] text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              I enjoy building scalable full-stack applications, concurrent microservices, and backend architectures. Experienced in queue-driven AI pipelines, role-based access control systems, and real-time state machines. This portfolio showcases some of my work and learnings.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-1"
            >
              <Button size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-all" asChild>
                <Link href="#projects">
                  View projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                {/* Place your resume file at /public/resume.pdf */}
                <Link href="/resume.pdf" target="_blank">
                  <Download className="mr-2 h-4 w-4" />
                  Download résumé
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex gap-4 pt-3"
            >
              <Button variant="ghost" size="icon" asChild>
                <Link href="https://github.com/YOGESH-08" target="_blank">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="www.linkedin.com/in/yogesh-kumar-n-853084310" target="_blank">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="mailto:yogeshkumar.n1234@gmail.com">
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md"
          >
            <div className="relative rounded-3xl border border-border/60 bg-card/80 shadow-xl backdrop-blur-xl p-4 sm:p-5 glass-card">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-background to-accent/10">
                {/* Drop your photo as /public/profile.jpg or change src */}
                <Image
                  src="/profile.jpg"
                  alt="Portrait of Yogesh Kumar N"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 70vw, 320px"
                />
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-sm font-semibold text-primary uppercase tracking-[0.18em]">
                  Full‑Stack · Backend · DevOps
                </p>
                <p className="text-base font-medium text-foreground">
                  Pre‑Final Year · B.Tech in IT · VIT
                </p>
                <p className="text-xs text-muted-foreground">
                  Currently building queue-driven microservices, AI evaluations, and scalable full-stack web systems.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="h-10 w-6 rounded-full border-2 border-muted-foreground/70 p-1">
          <div className="h-2 w-full rounded-full bg-muted-foreground" />
        </div>
      </motion.div>
    </section>
  )
}
