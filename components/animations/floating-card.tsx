"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface FloatingCardProps {
  children: ReactNode
  delay?: number
  index?: number
}

export function FloatingCard({ children, delay = 0, index = 0 }: FloatingCardProps) {
  const rotation = (index % 3) * 2 - 2 // -2, 0, 2

  return (
    <motion.div
      initial={{
        y: 20,
        opacity: 0,
        rotateZ: rotation,
      }}
      animate={{
        y: [0, -10, 0],
        opacity: 1,
        rotateZ: rotation,
      }}
      transition={{
        duration: 4 + index,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
      whileHover={{
        y: -15,
        rotateZ: 0,
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  )
}
