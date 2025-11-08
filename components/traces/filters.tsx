"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Search, X } from "lucide-react"

interface FilterState {
  search: string
  status: "all" | "success" | "error"
  provider: "all" | "openai" | "anthropic" | "groq"
  model: string
}

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void
}

export function Filters({ onFilterChange }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: "all",
    provider: "all",
    model: "",
  })

  const handleChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleReset = () => {
    const defaultFilters = {
      search: "",
      status: "all" as const,
      provider: "all" as const,
      model: "",
    }
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  return (
    <motion.div
      className="glass-card rounded-xl border border-border/30 p-4 mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-4 flex-wrap">
        {/* Search */}
        <motion.div className="flex-1 min-w-64 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search traces..."
            value={filters.search}
            onChange={(e) => handleChange("search", e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input/50 border border-border/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </motion.div>

        {/* Status Filter */}
        <motion.select
          value={filters.status}
          onChange={(e) => handleChange("status", e.target.value)}
          className="px-4 py-2 bg-input/50 border border-border/30 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        >
          <option value="all">All Status</option>
          <option value="success">Success</option>
          <option value="error">Error</option>
        </motion.select>

        {/* Provider Filter */}
        <motion.select
          value={filters.provider}
          onChange={(e) => handleChange("provider", e.target.value)}
          className="px-4 py-2 bg-input/50 border border-border/30 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        >
          <option value="all">All Providers</option>
          <option value="openai">OpenAI</option>
          <option value="anthropic">Anthropic</option>
          <option value="groq">Groq</option>
        </motion.select>

        {/* Reset */}
        <motion.button
          onClick={handleReset}
          className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <X className="w-4 h-4" />
          Reset
        </motion.button>
      </div>
    </motion.div>
  )
}
