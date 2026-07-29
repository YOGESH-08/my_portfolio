"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Loader2 } from "lucide-react"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"

const projects = [
  {
    title: "PapersMCP",
    description:
      "An MCP server for CodeChef VIT's Papers Platform enabling natural-language paper search (query → filter → MongoDB) via Gemini Flash, exposed as an MCP tool.",
    tech: ["Node.js", "MCP SDK", "Gemini Flash", "MongoDB"],
    github: "https://github.com/YOGESH-08",
    demo: "#",
  },
  {
    title: "CodeRed",
    description:
      "A real-time multiplayer coding-deduction game featuring a server-authoritative state machine (lobby → round → vote → result) with Socket.io and timer-driven phase transitions.",
    tech: ["React", "Node.js", "Socket.io", "TypeScript"],
    github: "https://github.com/YOGESH-08",
    demo: "#",
  },
  {
    title: "ProbMap",
    description:
      "A civic issue reporting platform with a React dashboard for real-time tracking, admin moderation, REST APIs, Firebase authentication, and Cloudinary media uploads.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase", "Cloudinary"],
    github: "https://github.com/YOGESH-08",
    demo: "#",
  },
]

export function Projects() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="projects" className="container mx-auto px-4 md:px-6 py-24 md:py-32 bg-muted/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Projects</h2>
          <p className="text-muted-foreground max-w-[700px] mx-auto">
            Showcasing innovative solutions in Full-Stack, Backend, and Systems Development.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
             Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="h-full flex flex-col overflow-hidden">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex gap-2">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4">
                  <Skeleton className="h-9 w-full" />
                  <Skeleton className="h-9 w-full" />
                </CardFooter>
              </Card>
            ))
          ) : (
            <>
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card className="h-full flex flex-col glass-card overflow-hidden group">
                    <CardHeader>
                      <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="outline" className="bg-background/50">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-3 pt-4">
                      {project.github && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className={project.demo && project.demo !== "#" ? "flex-1" : "w-full"} 
                          asChild
                        >
                          <Link href={project.github} target="_blank">
                            <Github className="mr-2 h-4 w-4" />
                            Code
                          </Link>
                        </Button>
                      )}
                      {project.demo && project.demo !== "#" && (
                        <Button size="sm" className="flex-1" asChild>
                          <Link href={project.demo} target="_blank">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Demo
                          </Link>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
              
              {/* Coming Soon Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -5 }}
              >
                 <Card className="h-full flex flex-col items-center justify-center border-dashed border-2 bg-transparent shadow-none">
                    <CardContent className="flex flex-col items-center text-center p-6 space-y-2 text-muted-foreground">
                       <Loader2 className="h-8 w-8 animate-spin text-primary/50" />
                       <p className="font-medium">More in progress...</p>
                       
                    </CardContent>
                 </Card>
              </motion.div>
            </>
          )}
        </div>
      </motion.div>
    </section>
  )
}
