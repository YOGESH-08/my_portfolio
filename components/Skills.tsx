"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const skills = {
  "Languages": ["Go", "TypeScript/JavaScript", "Python", "SQL", "C", "C++", "Java"],
  "Backend": ["Echo (Go)", "Node.js/Express", "REST API Design", "Microservices", "JWT", "RBAC/Feature-flags"],
  "Frontend": ["Next.js 16", "React 19", "Tailwind CSS", "Radix UI / shadcn", "TanStack Query"],
  "Databases": ["PostgreSQL (pgx, goose)", "MongoDB", "Redis", "Firebase", "Supabase"],
  "Cloud & DevOps": ["AWS (ECS, S3, SQS, ECR)", "Docker", "GitHub Actions CI/CD", "OpenTelemetry", "Grafana"],
  "AI / LLM": ["Google Gemini", "OpenAI", "OpenRouter", "OCR pipelines", "LLM observability (PostHog)", "Prompt engineering"],
  "Payments & Auth": ["Razorpay", "WorkOS", "Casbin", "Socket.IO"],
  "Tools": ["Git", "Swagger/OpenAPI", "Postman", "Judge0"]
}

export function Skills() {
  return (
    <section id="skills" className="container mx-auto px-4 md:px-6 py-24 bg-muted/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Technical Skills</h2>
          <p className="text-muted-foreground max-w-[700px]">
            A comprehensive toolkit for building modern, scalable, and decentralized applications.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-4 p-6 rounded-xl border bg-card text-card-foreground shadow glass-card hover:bg-accent/5 transition-colors"
            >
              <h3 className="font-semibold text-lg">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <Badge key={skill} variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
