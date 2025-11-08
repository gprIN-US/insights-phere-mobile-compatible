"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

interface MetricGaugeProps {
  value: number
  max?: number
  label: string
  unit: string
  color?: string
  delay?: number
}

export function MetricGauge({
  value,
  max = 100,
  label,
  unit,
  color = "oklch(0.62 0.28 246)",
  delay = 0,
}: MetricGaugeProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const percentage = (value / max) * 100

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayValue(value)
    }, delay * 100)

    return () => clearTimeout(timer)
  }, [value, delay])

  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
    >
      <div className="relative w-24 h-24">
        {/* Background circle */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(99, 102, 241, 0.1)" strokeWidth="4" />
        </svg>

        {/* Progress circle */}
        <motion.svg
          className="absolute inset-0 w-full h-full -rotate-90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.1 }}
        >
          <motion.circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeDasharray={`${2 * Math.PI * 40}`}
            strokeDashoffset={`${2 * Math.PI * 40 * (1 - displayValue / max)}`}
            strokeLinecap="round"
            initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - displayValue / max) }}
            transition={{ duration: 1.5, delay: delay + 0.1 }}
          />
        </motion.svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className="text-2xl font-bold"
            style={{ color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
          >
            {displayValue.toFixed(0)}
          </motion.div>
          <motion.div
            className="text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.3 }}
          >
            {unit}
          </motion.div>
        </div>
      </div>

      <motion.p
        className="text-xs text-muted-foreground text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
      >
        {label}
      </motion.p>
    </motion.div>
  )
}
