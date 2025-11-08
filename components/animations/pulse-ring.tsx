"use client"

import { motion } from "framer-motion"

interface PulseRingProps {
  delay?: number
  color?: string
}

export function PulseRing({ delay = 0, color = "oklch(0.62 0.28 246)" }: PulseRingProps) {
  return (
    <div className="relative w-full h-full">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border"
          style={{
            borderColor: color,
          }}
          initial={{
            opacity: 0.8,
            scale: 0.8,
          }}
          animate={{
            opacity: 0,
            scale: 2.2,
          }}
          transition={{
            duration: 2,
            delay: delay + i * 0.4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}
