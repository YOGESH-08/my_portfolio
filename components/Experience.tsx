"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experience = [
  {
    role: "Software Engineer Intern",
    company: "BlankSage (AI-powered EdTech Exam Platform)",
    period: "Mar. 2026 – July 2026",
    location: "Remote",
    points: [
      "Built a queue-driven AI evaluation microservice in Go (Echo) that grades handwritten exams via an OCR → segmentation → LLM pipeline, processing ~100 sheets/min per worker using SQS and concurrent goroutines.",
      "Designed a pluggable multi-provider LLM routing layer (Gemini, OpenRouter, OpenAI) with context caching to cut token costs, plus per-call cost tracking in PostgreSQL.",
      "Extracted a standalone coding-exam microservice (teacher CRUD, test cases, submissions via Judge0), reaching 90%+ test coverage with Swagger docs.",
      "Built a database-backed feature-flag authorization system (80+ capability flags in PostgreSQL JSONB), replacing coarse role middleware."
    ],
    skills: ["Go", "Echo", "AWS SQS", "PostgreSQL", "Gemini", "OpenAI", "OpenRouter", "Judge0", "Swagger"],
  },
  {
    role: "Web Dev Lead – Full Stack",
    company: "CodeChef VIT Club",
    period: "Oct. 2025 – Present",
    location: "VIT, Vellore",
    points: [
      "Built an automated duplicate-paper detection pipeline that flags matching uploads for review on the Papers Platform, VIT’s largest PYQ portal used daily by thousands.",
      "Implemented Casbin-based RBAC and a verified-upload fast path for core contributors, cutting student upload turnaround time.",
      "Built an automated Gemini Vision metadata-tagging pipeline for PYQ PDFs with key rotation plus community tag-correction reporting."
    ],
    skills: ["Next.js", "React", "Casbin", "Gemini Vision", "Node.js", "RBAC"],
  },
  {
    role: "Devsoc’26 – Technical & Organising Committee",
    company: "CodeChef VIT Club / DEVSOC",
    period: "Feb. 2026",
    location: "VIT, Vellore",
    points: [
      "Built the portal round-page UI and backend routes/middleware/admin controllers (Go/Echo, Next.js) for the hackathon platform, supporting hundreds of concurrent participants with zero downtime."
    ],
    skills: ["Go", "Echo", "Next.js", "Middleware", "Portal Engineering"],
  },
  {
    role: "Frontend Intern",
    company: "Valsco Technology",
    period: "Jun. 2025 – Sep. 2025",
    location: "Remote",
    points: [
      "Built and owned the admin panel of a full-stack e-commerce platform (storefront, admin, agent dashboard) using React, Node.js, Express, TypeScript, MongoDB.",
      "Owned the agent dashboard and integrated Socket.IO for live chat and real-time presence tracking.",
      "Implemented Razorpay payments with signature verification, automated refunds, and inventory sync."
    ],
    skills: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO", "Razorpay"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">Experience</h2>
        
        <div className="relative border-l border-primary/20 ml-4 md:ml-12 space-y-12">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
              <Card className="glass-card transition-all hover:bg-accent/5">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                    <div>
                      <CardTitle className="text-xl font-bold">{item.role}</CardTitle>
                      <p className="text-primary font-medium">{item.company} <span className="text-xs text-muted-foreground font-normal">({item.location})</span></p>
                    </div>
                    <Badge variant="outline" className="w-fit shrink-0">{item.period}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="list-disc pl-5 space-y-2 text-muted-foreground text-sm">
                    {item.points.map((point, pIndex) => (
                      <li key={pIndex} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
