"use client"

import { motion } from "framer-motion"

interface Provider {
  name: string
  status: "healthy" | "degraded"
  uptime: number
  traffic: number
  delay?: number
}

const providers: Provider[] = [
  { name: "OpenAI", status: "healthy", uptime: 99.98, traffic: 45, delay: 0 },
  { name: "Anthropic", status: "healthy", uptime: 99.95, traffic: 30, delay: 0.1 },
  { name: "Groq", status: "healthy", uptime: 99.97, traffic: 20, delay: 0.2 },
  { name: "Cohere", status: "degraded", uptime: 99.82, traffic: 5, delay: 0.3 },
]

export function ProviderHealth() {
  return (
    <motion.div
      className="glass-card rounded-xl border border-border/30 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Provider Health</h3>
        <p className="text-sm text-muted-foreground">Model provider status</p>
      </div>

      <div className="space-y-3">
        {providers.map((provider) => (
          <motion.div
            key={provider.name}
            className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-border/20 hover:border-primary/30 transition-all"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: provider.delay }}
          >
            <div className="flex items-center gap-3 flex-1">
              <motion.div
                className={`w-2.5 h-2.5 rounded-full ${provider.status === "healthy" ? "bg-accent" : "bg-yellow-500"}`}
                animate={
                  provider.status === "healthy"
                    ? { boxShadow: ["0 0 0 0 rgba(99, 102, 241, 0.3)", "0 0 0 6px rgba(99, 102, 241, 0)"] }
                    : {}
                }
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{provider.name}</p>
                <p className="text-xs text-muted-foreground">{provider.traffic}% traffic share</p>
              </div>
            </div>
            <motion.div
              className="text-right"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: provider.delay + 0.2 }}
            >
              <p className="text-sm font-semibold text-accent">{provider.uptime}%</p>
              <p className="text-xs text-muted-foreground">uptime</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
