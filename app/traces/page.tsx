"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { LayoutWrapper } from "@/components/layout/layout-wrapper"
import { TraceRow } from "@/components/traces/trace-row"
import { Filters } from "@/components/traces/filters"
import { Activity } from "lucide-react"

const mockTraces = [
  {
    id: "r_1k2d8",
    model: "gpt-4o",
    latency: 842,
    tokens: 750,
    cost: 0.0029,
    status: "success" as const,
    provider: "OpenAI",
    timestamp: "14:32:09",
  },
  {
    id: "r_9k1x3",
    model: "claude-3.5",
    latency: 1205,
    tokens: 1200,
    cost: 0.0145,
    status: "success" as const,
    provider: "Anthropic",
    timestamp: "14:31:52",
  },
  {
    id: "r_7m4p9",
    model: "gpt-4-turbo",
    latency: 634,
    tokens: 512,
    cost: 0.0012,
    status: "success" as const,
    provider: "OpenAI",
    timestamp: "14:31:45",
  },
  {
    id: "r_2h9f5",
    model: "groq-mixtral",
    latency: 287,
    tokens: 650,
    cost: 0.0003,
    status: "success" as const,
    provider: "Groq",
    timestamp: "14:31:38",
  },
  {
    id: "r_8w3j2",
    model: "gpt-4o",
    latency: 156,
    tokens: 890,
    cost: 0.0034,
    status: "error" as const,
    provider: "OpenAI",
    timestamp: "14:31:22",
  },
]

export default function TracesPage() {
  const [filters, setFilters] = useState({
    search: "",
    status: "all" as any,
    provider: "all" as any,
    model: "",
  })

  const filteredTraces = mockTraces.filter((trace) => {
    if (filters.search && !trace.id.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.status !== "all" && trace.status !== filters.status) return false
    if (filters.provider !== "all" && trace.provider.toLowerCase() !== filters.provider.toLowerCase()) return false
    return true
  })

  return (
    <LayoutWrapper>
      <motion.div
        className="p-8 space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              className="p-2 rounded-lg bg-primary/10 text-primary"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              <Activity className="w-6 h-6" />
            </motion.div>
            <h1 className="text-4xl font-bold text-foreground">Traces</h1>
          </div>
          <p className="text-muted-foreground">Live request table with expandable span trees</p>
        </motion.div>

        {/* Filters */}
        <Filters onFilterChange={setFilters} />

        {/* Table */}
        <motion.div
          className="glass-card rounded-xl border border-border/30 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <motion.tr
                  className="border-b border-border/30 bg-primary/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Request ID</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Model</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Latency</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Tokens</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Cost</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Status</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Provider</th>
                  <th className="px-6 py-3 text-left font-semibold text-foreground">Time</th>
                </motion.tr>
              </thead>
              <tbody>
                {filteredTraces.length > 0 ? (
                  filteredTraces.map((trace, index) => (
                    <TraceRow key={trace.id} {...trace} delay={0.3 + index * 0.05} />
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center">
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-muted-foreground">
                        No traces found matching your filters
                      </motion.div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Pagination Info */}
        <motion.div
          className="flex items-center justify-between text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span>
            Showing {filteredTraces.length} of {mockTraces.length} traces
          </span>
          <div className="flex gap-2">
            <motion.button
              className="px-3 py-1 rounded-lg border border-border/30 hover:bg-primary/10 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              Previous
            </motion.button>
            <motion.button
              className="px-3 py-1 rounded-lg border border-border/30 hover:bg-primary/10 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              Next
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </LayoutWrapper>
  )
}
