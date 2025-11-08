"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { LayoutWrapper } from "@/components/layout/layout-wrapper"
import { VariantCard } from "@/components/experiments/variant-card"
import { Confetti } from "@/components/experiments/confetti"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Flag as Flask, Play, RotateCcw } from "lucide-react"

const experimentData = [
  { day: "Mon", variantA: 68, variantB: 72, variantC: 71 },
  { day: "Tue", variantA: 70, variantB: 74, variantC: 73 },
  { day: "Wed", variantA: 72, variantB: 76, variantC: 75 },
  { day: "Thu", variantA: 71, variantB: 78, variantC: 77 },
  { day: "Fri", variantA: 73, variantB: 80, variantC: 78 },
  { day: "Sat", variantA: 75, variantB: 82, variantC: 79 },
  { day: "Sun", variantA: 74, variantB: 84, variantC: 81 },
]

interface Variant {
  id: string
  name: string
  version: string
  isControl: boolean
  winRate: number
  samples: number
  avgLatency: number
  avgCost: number
  toxicity: number
  isRunning: boolean
}

const initialVariants: Variant[] = [
  {
    id: "a",
    name: "Model A",
    version: "1.0",
    isControl: true,
    winRate: 68,
    samples: 45230,
    avgLatency: 287,
    avgCost: 0.0024,
    toxicity: 1.2,
    isRunning: true,
  },
  {
    id: "b",
    name: "Model B",
    version: "2.1",
    isControl: false,
    winRate: 84,
    samples: 43812,
    avgLatency: 312,
    avgCost: 0.0031,
    toxicity: 0.8,
    isRunning: true,
  },
  {
    id: "c",
    name: "Model C",
    version: "1.5",
    isControl: false,
    winRate: 81,
    samples: 41920,
    avgLatency: 298,
    avgCost: 0.0028,
    toxicity: 1.1,
    isRunning: true,
  },
]

export default function ExperimentsPage() {
  const [variants, setVariants] = useState(initialVariants)
  const [showConfetti, setShowConfetti] = useState(false)

  const winner = variants.reduce((prev, current) => (prev.winRate > current.winRate ? prev : current))

  const toggleVariant = (id: string) => {
    setVariants(variants.map((v) => (v.id === id ? { ...v, isRunning: !v.isRunning } : v)))
  }

  const handleReset = () => {
    setVariants(initialVariants)
    setShowConfetti(false)
  }

  const handleDeclareWinner = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  return (
    <LayoutWrapper>
      <motion.div
        className="p-8 space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className="p-2 rounded-lg bg-primary/10 text-primary"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                <Flask className="w-6 h-6" />
              </motion.div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">Experiments</h1>
                <p className="text-muted-foreground">A/B/C testing with real-time metrics</p>
              </div>
            </div>

            <div className="flex gap-2">
              <motion.button
                onClick={handleDeclareWinner}
                className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-all flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-4 h-4" />
                Declare Winner
              </motion.button>
              <motion.button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg bg-muted/20 text-muted-foreground hover:bg-muted/30 transition-all flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Variant Cards */}
        <motion.div
          className="grid grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
        >
          {variants.map((variant, index) => (
            <VariantCard
              key={variant.id}
              {...variant}
              delay={index * 0.1}
              onToggle={() => toggleVariant(variant.id)}
              isWinner={variant.id === winner.id && winner.winRate > 75}
            />
          ))}
        </motion.div>

        {/* Trend Chart */}
        <motion.div
          className="glass-card rounded-xl border border-border/30 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-1">Win Rate Trend</h3>
            <p className="text-sm text-muted-foreground">7-day performance comparison</p>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={experimentData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99, 102, 241, 0.1)" />
              <XAxis dataKey="day" tick={{ fill: "rgba(165, 180, 252, 0.6)", fontSize: 12 }} />
              <YAxis tick={{ fill: "rgba(165, 180, 252, 0.6)", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "rgba(248, 250, 252, 0.8)" }}
              />
              <Legend />
              <Line type="monotone" dataKey="variantA" stroke="oklch(0.62 0.28 246)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="variantB" stroke="oklch(0.65 0.25 200)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="variantC" stroke="oklch(0.68 0.22 150)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          className="grid grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <motion.div className="glass-card rounded-xl border border-border/30 p-6" whileHover={{ y: -4 }}>
            <h4 className="text-sm font-semibold text-muted-foreground mb-2">Total Samples</h4>
            <p className="text-3xl font-bold gradient-text">
              {(variants.reduce((sum, v) => sum + v.samples, 0) / 1000).toFixed(0)}k
            </p>
          </motion.div>

          <motion.div className="glass-card rounded-xl border border-border/30 p-6" whileHover={{ y: -4 }}>
            <h4 className="text-sm font-semibold text-muted-foreground mb-2">Avg Win Rate</h4>
            <p className="text-3xl font-bold text-accent">
              {(variants.reduce((sum, v) => sum + v.winRate, 0) / variants.length).toFixed(1)}%
            </p>
          </motion.div>

          <motion.div className="glass-card rounded-xl border border-border/30 p-6" whileHover={{ y: -4 }}>
            <h4 className="text-sm font-semibold text-muted-foreground mb-2">Best Performer</h4>
            <p className="text-3xl font-bold text-primary">{winner.name}</p>
          </motion.div>
        </motion.div>
      </motion.div>

      <AnimatePresence>{showConfetti && <Confetti />}</AnimatePresence>
    </LayoutWrapper>
  )
}
