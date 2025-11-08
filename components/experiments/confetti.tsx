"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Confetto {
  id: number
  x: number
  delay: number
  duration: number
  color: string
}

export function Confetti() {
  const [confetti, setConfetti] = useState<Confetto[]>([])

  useEffect(() => {
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.2,
      duration: 2 + Math.random() * 0.5,
      color: ["bg-primary", "bg-accent", "bg-secondary"][Math.floor(Math.random() * 3)],
    }))
    setConfetti(particles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none">
      {confetti.map((c) => (
        <motion.div
          key={c.id}
          className={`absolute w-2 h-2 ${c.color} rounded-full`}
          initial={{ x: `${c.x}%`, y: -10, opacity: 1 }}
          animate={{ x: `${c.x + (Math.random() - 0.5) * 50}%`, y: window.innerHeight + 10, opacity: 0 }}
          transition={{ duration: c.duration, delay: c.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  )
}
