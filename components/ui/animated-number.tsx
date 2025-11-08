"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface AnimatedNumberProps {
  value: number
  suffix?: string
  precision?: number
  duration?: number
}

export function AnimatedNumber({ value, suffix = "", precision = 0, duration = 1 }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const start = 0
    const end = value
    const timer = setInterval(() => {
      setDisplayValue((prev) => {
        const increment = (end - start) / (duration * 100)
        const next = prev + increment
        return next >= end ? end : next
      })
    }, duration * 10)

    return () => clearInterval(timer)
  }, [value, duration])

  return (
    <motion.span className="font-mono">
      {displayValue.toFixed(precision)}
      {suffix}
    </motion.span>
  )
}
