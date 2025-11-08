"use client"

import { motion } from "framer-motion"

interface LiveIndicatorProps {
  isConnected: boolean
  lastUpdate?: string
}

export function LiveIndicator({ isConnected, lastUpdate }: LiveIndicatorProps) {
  return (
    <motion.div className="flex items-center gap-2 text-xs">
      <motion.div
        className={`w-2 h-2 rounded-full ${isConnected ? "bg-accent" : "bg-destructive"}`}
        animate={
          isConnected
            ? { scale: [1, 1.2, 1], boxShadow: ["0 0 0 0 rgba(99, 102, 241, 0.3)", "0 0 0 8px rgba(99, 102, 241, 0)"] }
            : {}
        }
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <span className="text-muted-foreground">
        {isConnected ? "Live" : "Offline"}
        {lastUpdate && <span className="ml-2 text-[11px]">updated {lastUpdate}</span>}
      </span>
    </motion.div>
  )
}
