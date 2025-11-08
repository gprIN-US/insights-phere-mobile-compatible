"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { AlertCircle, CheckCircle } from "lucide-react"

interface BudgetSliderProps {
  label: string
  value: number
  max: number
  onChange: (value: number) => void
  unit: string
  warning?: number
  delay?: number
}

export function BudgetSlider({ label, value, max, onChange, unit, warning, delay = 0 }: BudgetSliderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const isWarning = warning && value >= warning
  const percentage = (value / max) * 100

  return (
    <motion.div
      className="glass-card rounded-xl border border-border/30 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <label className="text-sm font-semibold text-foreground">{label}</label>
        <motion.div
          className="flex items-center gap-2"
          animate={isWarning ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        >
          {isWarning && <AlertCircle className="w-4 h-4 text-yellow-500" />}
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {value.toFixed(2)}
          </span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </motion.div>
      </div>

      {/* Slider Container */}
      <div className="relative mb-4">
        {/* Background track */}
        <div className="h-2 rounded-full bg-muted/30" />

        {/* Filled track */}
        <motion.div
          className={`absolute h-2 rounded-full transition-all ${
            isWarning ? "bg-gradient-to-r from-yellow-500 to-orange-500" : "bg-gradient-to-r from-primary to-accent"
          }`}
          style={{ width: `${percentage}%` }}
        />

        {/* Slider input */}
        <input
          type="range"
          min="0"
          max={max}
          value={value}
          onChange={(e) => onChange(Number.parseFloat(e.target.value))}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          className="absolute inset-0 w-full h-2 opacity-0 cursor-pointer"
        />

        {/* Slider thumb */}
        <motion.div
          className="absolute -top-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg cursor-grab active:cursor-grabbing border-2 border-background"
          style={{ left: `calc(${percentage}% - 10px)` }}
          animate={{ scale: isDragging ? 1.2 : 1 }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Info */}
      <motion.div
        className="flex items-center justify-between text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
      >
        <span className="text-muted-foreground">0 {unit}</span>
        {warning && <span className="text-yellow-500 font-semibold">Warning at {warning.toFixed(2)}</span>}
        <span className="text-muted-foreground">
          {max} {unit}
        </span>
      </motion.div>

      {/* Status badge */}
      {!isWarning && (
        <motion.div
          className="mt-3 flex items-center gap-2 text-xs text-accent"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.3 }}
        >
          <CheckCircle className="w-3.5 h-3.5" />
          Within budget
        </motion.div>
      )}
    </motion.div>
  )
}
