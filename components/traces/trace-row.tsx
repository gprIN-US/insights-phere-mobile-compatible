"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, AlertCircle, CheckCircle } from "lucide-react"

interface TraceRowProps {
  id: string
  model: string
  latency: number
  tokens: number
  cost: number
  status: "success" | "error"
  provider: string
  timestamp: string
  onExpand?: () => void
  delay?: number
}

export function TraceRow({
  id,
  model,
  latency,
  tokens,
  cost,
  status,
  provider,
  timestamp,
  onExpand,
  delay = 0,
}: TraceRowProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <motion.tr
        className="border-b border-border/20 hover:bg-primary/5 transition-colors cursor-pointer group"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay }}
      >
        <td className="px-6 py-4 text-sm">
          <motion.button
            className="inline-flex items-center gap-2 text-primary hover:text-accent"
            onClick={() => {
              setExpanded(!expanded)
              onExpand?.()
            }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronRight className="w-4 h-4" />
            </motion.div>
            <code className="font-mono">{id}</code>
          </motion.button>
        </td>

        <td className="px-6 py-4 text-sm text-foreground">{model}</td>

        <td className="px-6 py-4 text-sm">
          <motion.span className="text-accent font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {latency}ms
          </motion.span>
        </td>

        <td className="px-6 py-4 text-sm text-muted-foreground">{tokens} tokens</td>

        <td className="px-6 py-4 text-sm text-muted-foreground">${cost.toFixed(4)}</td>

        <td className="px-6 py-4 text-sm">
          <motion.div
            className={`inline-flex items-center gap-2 px-2 py-1 rounded-lg ${
              status === "success" ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive"
            }`}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            {status === "success" ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {status}
          </motion.div>
        </td>

        <td className="px-6 py-4 text-sm text-muted-foreground">{provider}</td>

        <td className="px-6 py-4 text-sm text-muted-foreground">{timestamp}</td>
      </motion.tr>

      {/* Expanded trace details */}
      <AnimatePresence>
        {expanded && (
          <motion.tr
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <td colSpan={8} className="px-6 py-4 border-b border-border/20">
              <motion.div
                className="glass-card rounded-lg p-6 bg-primary/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-4">Request Spans</h4>
                    <div className="space-y-3">
                      <motion.div
                        className="p-3 rounded-lg bg-card/50 border border-border/20"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.15 }}
                      >
                        <p className="text-xs font-mono text-accent">generate</p>
                        <p className="text-xs text-muted-foreground mt-1">Duration: {latency}ms</p>
                      </motion.div>

                      <motion.div
                        className="p-3 rounded-lg bg-card/50 border border-border/20"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <p className="text-xs font-mono text-primary">tokenize</p>
                        <p className="text-xs text-muted-foreground mt-1">Duration: 12ms</p>
                      </motion.div>

                      <motion.div
                        className="p-3 rounded-lg bg-card/50 border border-border/20"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.25 }}
                      >
                        <p className="text-xs font-mono text-primary">encode</p>
                        <p className="text-xs text-muted-foreground mt-1">Duration: 8ms</p>
                      </motion.div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-4">Metadata</h4>
                    <motion.div
                      className="space-y-2 text-xs"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Input Tokens:</span>
                        <span className="text-foreground font-mono">512</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Output Tokens:</span>
                        <span className="text-foreground font-mono">238</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Cost:</span>
                        <span className="text-accent font-mono">${cost.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Temperature:</span>
                        <span className="text-foreground font-mono">0.7</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </td>
          </motion.tr>
        )}
      </AnimatePresence>
    </>
  )
}
