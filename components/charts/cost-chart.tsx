"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { motion } from "framer-motion"
import { DollarSign } from "lucide-react"

const data = [
  { time: "00:00", cost: 2.4, tps: 240 },
  { time: "02:00", cost: 3.2, tps: 320 },
  { time: "04:00", cost: 1.9, tps: 190 },
  { time: "06:00", cost: 4.5, tps: 450 },
  { time: "08:00", cost: 2.8, tps: 280 },
  { time: "10:00", cost: 3.1, tps: 310 },
  { time: "12:00", cost: 5.2, tps: 520 },
]

export function CostChart() {
  return (
    <motion.div
      className="glass-card rounded-xl border border-border/30 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Cost per Minute</h3>
          <p className="text-sm text-muted-foreground">Real-time spend tracking</p>
        </div>
        <motion.div
          className="p-3 rounded-lg bg-primary/10 text-primary"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        >
          <DollarSign className="w-5 h-5" />
        </motion.div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.62 0.28 246)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.62 0.28 246)" stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Area type="monotone" dataKey="cost" stroke="oklch(0.62 0.28 246)" fill="url(#costGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
