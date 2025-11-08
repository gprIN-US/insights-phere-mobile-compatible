"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface StatCardProps {
  label: string
  value: string | number
  icon?: ReactNode
  trend?: { value: number; direction: "up" | "down" }
  delay?: number
}

export function StatCard({ label, value, icon, trend, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      className="glass-card p-6 rounded-xl border border-border/30"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2, borderColor: "rgba(99, 102, 241, 0.3)" }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <motion.h3
            className="text-3xl font-bold text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2, duration: 0.5 }}
          >
            {value}
          </motion.h3>
        </div>
        {icon && (
          <motion.div
            className="p-3 rounded-lg bg-primary/10 text-primary"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          >
            {icon}
          </motion.div>
        )}
      </div>

      {trend && (
        <motion.div
          className={`text-xs font-semibold ${trend.direction === "up" ? "text-accent" : "text-destructive"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.4 }}
        >
          {trend.direction === "up" ? "↗" : "↘"} {trend.value}% today
        </motion.div>
      )}
    </motion.div>
  )
}
