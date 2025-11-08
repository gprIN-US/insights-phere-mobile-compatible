"use client"

import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from "recharts"
import { motion } from "framer-motion"

const data = [
  { time: "00:00", p50: 250, p95: 650 },
  { time: "01:00", p50: 280, p95: 680 },
  { time: "02:00", p50: 220, p95: 620 },
  { time: "03:00", p50: 310, p95: 720 },
  { time: "04:00", p50: 240, p95: 640 },
  { time: "05:00", p50: 290, p95: 700 },
  { time: "06:00", p50: 260, p95: 660 },
  { time: "07:00", p50: 340, p95: 760 },
  { time: "08:00", p50: 210, p95: 580 },
  { time: "09:00", p50: 270, p95: 670 },
  { time: "10:00", p50: 300, p95: 710 },
  { time: "11:00", p50: 250, p95: 650 },
]

export function LatencyChart() {
  return (
    <motion.div
      className="glass-card rounded-xl border border-border/30 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Latency (ms)</h3>
        <p className="text-sm text-muted-foreground">P50 vs P95 percentiles</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(99, 102, 241, 0.1)" />
          <XAxis
            dataKey="time"
            tick={{ fill: "rgba(165, 180, 252, 0.6)", fontSize: 12 }}
            stroke="rgba(99, 102, 241, 0.2)"
          />
          <YAxis tick={{ fill: "rgba(165, 180, 252, 0.6)", fontSize: 12 }} stroke="rgba(99, 102, 241, 0.2)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "rgba(248, 250, 252, 0.8)" }}
          />
          <Line type="monotone" dataKey="p50" stroke="oklch(0.62 0.28 246)" strokeWidth={2} dot={false} />
          <Line
            type="monotone"
            dataKey="p95"
            stroke="oklch(0.65 0.25 200)"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
