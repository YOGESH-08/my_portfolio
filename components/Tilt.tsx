"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

/** Swings its content up from flat to upright as it scrolls into view. */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.62"] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [-48, 0])
  const z = useTransform(scrollYProgress, [0, 1], [-260, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0.1, 1])
  return (
    <div ref={ref} className={className}>
      <motion.div className="tilt" style={{ rotateX, z, opacity, transformPerspective: 1100, transformOrigin: "50% 0%" }}>
        {children}
      </motion.div>
    </div>
  )
}
