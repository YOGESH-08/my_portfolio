"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Phone } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card className="glass-card overflow-hidden">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">Get in Touch</CardTitle>
            <CardDescription className="text-lg mt-2">
              Interested in collaborating or have a project in mind? Let's connect!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col gap-4 text-center">
              <Button size="lg" className="w-full sm:w-auto mx-auto" asChild>
                <Link href="mailto:yogeshkumar.n1234@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  yogeshkumar.n1234@gmail.com
                </Link>
              </Button>
              <div className="flex justify-center gap-4 mt-4">
                <Button variant="outline" size="icon" asChild>
                  <Link href="https://github.com/YOGESH-08" target="_blank">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href="https://linkedin.com/in/yogesh-kumar-n" target="_blank">
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <Link href="tel:+919786409506">
                    <Phone className="h-5 w-5" />
                    <span className="sr-only">Phone</span>
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="text-center text-sm text-muted-foreground pt-8 border-t">
              <p>© {new Date().getFullYear()} Yogesh Kumar N. All rights reserved.</p>
              <p>Built with Next.js, Tailwind CSS, ShadCN UI, and Framer Motion.</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
