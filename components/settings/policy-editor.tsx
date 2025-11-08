"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Code2, Check, X, AlertCircle } from "lucide-react"

interface Policy {
  id: string
  name: string
  rules: string
  active: boolean
  lastUpdated: string
}

const defaultPolicies: Policy[] = [
  {
    id: "1",
    name: "Cost-Optimized Routing",
    rules: `if (cost < 0.005) {\n  route: "groq"\n} else if (latency < 500) {\n  route: "openai"\n} else {\n  route: "anthropic"\n}`,
    active: true,
    lastUpdated: "2025-11-07 14:32",
  },
  {
    id: "2",
    name: "High-Reliability",
    rules: `if (uptime > 99.9) {\n  weight: 1.0\n} else if (uptime > 99.5) {\n  weight: 0.5\n} else {\n  weight: 0\n}`,
    active: false,
    lastUpdated: "2025-11-06 10:15",
  },
]

export function PolicyEditor() {
  const [policies, setPolicies] = useState<Policy[]>(defaultPolicies)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [validationError, setValidationError] = useState<string | null>(null)

  const startEdit = (policy: Policy) => {
    setEditingId(policy.id)
    setEditValue(policy.rules)
    setValidationError(null)
  }

  const saveEdit = (id: string) => {
    // Simple validation
    if (!editValue.trim()) {
      setValidationError("Policy cannot be empty")
      return
    }

    setPolicies(
      policies.map((p) => (p.id === id ? { ...p, rules: editValue, lastUpdated: new Date().toLocaleString() } : p)),
    )
    setEditingId(null)
    setValidationError(null)
  }

  const togglePolicy = (id: string) => {
    setPolicies(policies.map((p) => (p.id === id ? { ...p, active: !p.active } : p)))
  }

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {policies.map((policy, index) => (
        <motion.div
          key={policy.id}
          className="glass-card rounded-xl border border-border/30 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-lg font-bold text-foreground">{policy.name}</h3>
                <motion.button
                  onClick={() => togglePolicy(policy.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    policy.active ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {policy.active ? "Active" : "Inactive"}
                </motion.button>
              </div>
              <p className="text-xs text-muted-foreground">Updated {policy.lastUpdated}</p>
            </div>

            <motion.div
              className="p-2 rounded-lg bg-primary/10 text-primary"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            >
              <Code2 className="w-5 h-5" />
            </motion.div>
          </div>

          {editingId === policy.id ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <div className="relative mb-4">
                <textarea
                  value={editValue}
                  onChange={(e) => {
                    setEditValue(e.target.value)
                    setValidationError(null)
                  }}
                  className="w-full h-40 p-4 bg-input/50 border border-border/30 rounded-lg text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  spellCheck="false"
                />
              </div>

              {validationError && (
                <motion.div
                  className="mb-4 flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <AlertCircle className="w-4 h-4" />
                  {validationError}
                </motion.div>
              )}

              <div className="flex gap-2 justify-end">
                <motion.button
                  onClick={() => setEditingId(null)}
                  className="px-4 py-2 rounded-lg bg-muted/20 text-muted-foreground hover:bg-muted/30 transition-all flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X className="w-4 h-4" />
                  Cancel
                </motion.button>
                <motion.button
                  onClick={() => saveEdit(policy.id)}
                  className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-all flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Check className="w-4 h-4" />
                  Save
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              className="mb-4 p-4 rounded-lg bg-card/50 border border-border/20 font-mono text-sm text-muted-foreground overflow-x-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <pre>{policy.rules}</pre>
            </motion.div>
          )}

          {editingId !== policy.id && (
            <motion.button
              onClick={() => startEdit(policy)}
              className="w-full px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Edit Policy
            </motion.button>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}
