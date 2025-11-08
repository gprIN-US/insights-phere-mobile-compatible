"use client"

import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Play, Pause } from "lucide-react"

interface VariantCardProps {
  name: string
  version: string
  isControl?: boolean
  winRate: number
  samples: number
  avgLatency: number
  avgCost: number
  toxicity: number
  isRunning: boolean
  delay?: number
  onToggle?: () => void
  isWinner?: boolean
}

const performanceData = [
  { metric: "Latency", value: 245 },
  { metric: "Cost", value: 0.28 },
  { metric: "Success", value: 99.2 },
]

export function VariantCard({
  name,
  version,
  isControl,
  winRate,
  samples,
  avgLatency,
  avgCost,
  toxicity,
  isRunning,
  delay = 0,
  onToggle,
  isWinner,
}: VariantCardProps) {
  return (
    <motion.div
      className={`glass-card rounded-xl border p-6 relative overflow-hidden ${
        isWinner ? "border-accent/50 bg-accent/5" : "border-border/30"
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, borderColor: "rgba(99, 102, 241, 0.3)" }}
    >
      {/* Winner Badge */}
      {isWinner && (
        <motion.div
          className="absolute top-0 right-0 bg-gradient-to-r from-accent to-primary px-4 py-1 text-xs font-bold text-primary-foreground rounded-bl-lg"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          WINNER
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-foreground">{name}</h3>
            {isControl && (
              <motion.span
                className="px-2 py-1 rounded-lg bg-primary/20 text-primary text-xs font-semibold"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
              >
                Control
              </motion.span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">v{version}</p>
        </div>

        <motion.button
          onClick={onToggle}
          className={`p-2 rounded-lg transition-all ${
            isRunning ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Win Rate Display */}
      <motion.div
        className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
      >
        <p className="text-xs text-muted-foreground mb-1">Win Rate</p>
        <motion.div
          className="flex items-baseline gap-2"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
          <span className="text-3xl font-bold gradient-text">{winRate}%</span>
          <motion.div animate={{ y: [0, -2, 0] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay }}>
            <TrendingUp className="w-5 h-5 text-accent" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.div
          className="p-3 rounded-lg bg-card/50 border border-border/20"
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: delay + 0.1 }}
        >
          <p className="text-xs text-muted-foreground">Samples</p>
          <p className="text-lg font-semibold text-accent">{samples.toLocaleString()}</p>
        </motion.div>

        <motion.div
          className="p-3 rounded-lg bg-card/50 border border-border/20"
          initial={{ x: 10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: delay + 0.15 }}
        >
          <p className="text-xs text-muted-foreground">Avg Latency</p>
          <p className="text-lg font-semibold text-primary">{avgLatency}ms</p>
        </motion.div>

        <motion.div
          className="p-3 rounded-lg bg-card/50 border border-border/20"
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: delay + 0.2 }}
        >
          <p className="text-xs text-muted-foreground">Cost</p>
          <p className="text-lg font-semibold text-foreground">${avgCost.toFixed(4)}</p>
        </motion.div>

        <motion.div
          className={`p-3 rounded-lg border ${
            toxicity < 2
              ? "bg-accent/10 border-accent/30 text-accent"
              : toxicity < 5
                ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-500"
                : "bg-destructive/10 border-destructive/30 text-destructive"
          }`}
          initial={{ x: 10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: delay + 0.25 }}
        >
          <p className="text-xs text-current/70">Toxicity</p>
          <p className="text-lg font-semibold text-current">{toxicity}%</p>
        </motion.div>
      </div>

      {/* Performance Chart */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 0.3 }}>
        <p className="text-xs text-muted-foreground mb-3">Performance Comparison</p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99, 102, 241, 0.1)" />
            <XAxis dataKey="metric" tick={{ fill: "rgba(165, 180, 252, 0.6)", fontSize: 11 }} />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="value" fill="oklch(0.62 0.28 246)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  )
}
