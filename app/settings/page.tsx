"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { LayoutWrapper } from "@/components/layout/layout-wrapper"
import { BudgetSlider } from "@/components/settings/budget-slider"
import { PolicyEditor } from "@/components/settings/policy-editor"
import { Settings, Save } from "lucide-react"

export default function SettingsPage() {
  const [monthlyBudget, setMonthlyBudget] = useState(500)
  const [dailyBudget, setDailyBudget] = useState(25)
  const [latencyTarget, setLatencyTarget] = useState(350)
  const [hasChanges, setHasChanges] = useState(false)

  const handleBudgetChange = (value: number) => {
    setMonthlyBudget(value)
    setHasChanges(true)
  }

  const handleDailyBudgetChange = (value: number) => {
    setDailyBudget(value)
    setHasChanges(true)
  }

  const handleLatencyChange = (value: number) => {
    setLatencyTarget(value)
    setHasChanges(true)
  }

  const handleSave = () => {
    setHasChanges(false)
    // Show success toast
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
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                <Settings className="w-6 h-6" />
              </motion.div>
              <div>
                <h1 className="text-4xl font-bold text-foreground">Settings</h1>
                <p className="text-muted-foreground">Budget and routing policy configuration</p>
              </div>
            </div>

            {hasChanges && (
              <motion.button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg transition-all flex items-center gap-2 font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Save className="w-4 h-4" />
                Save Changes
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Budget Section */}
        <motion.section
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
        >
          <motion.h2
            className="text-2xl font-bold text-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Budget Control
          </motion.h2>

          <div className="grid grid-cols-3 gap-6">
            <BudgetSlider
              label="Monthly Budget"
              value={monthlyBudget}
              max={1000}
              onChange={handleBudgetChange}
              unit="USD"
              warning={800}
              delay={0}
            />
            <BudgetSlider
              label="Daily Budget"
              value={dailyBudget}
              max={50}
              onChange={handleDailyBudgetChange}
              unit="USD"
              warning={40}
              delay={0.1}
            />
            <BudgetSlider
              label="Latency Target"
              value={latencyTarget}
              max={1000}
              onChange={handleLatencyChange}
              unit="ms"
              warning={800}
              delay={0.2}
            />
          </div>
        </motion.section>

        {/* Current Spend */}
        <motion.div
          className="grid grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div className="glass-card rounded-xl border border-border/30 p-6" whileHover={{ y: -4 }}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Month to Date</h3>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-accent">$387.42</p>
              <motion.div
                className="w-full h-2 rounded-full bg-muted/30"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  style={{ width: "77.5%" }}
                />
              </motion.div>
              <p className="text-xs text-muted-foreground">77.5% of monthly budget</p>
            </div>
          </motion.div>

          <motion.div className="glass-card rounded-xl border border-border/30 p-6" whileHover={{ y: -4 }}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Today</h3>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-primary">$12.34</p>
              <motion.div
                className="w-full h-2 rounded-full bg-muted/30"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  style={{ width: "49.4%" }}
                />
              </motion.div>
              <p className="text-xs text-muted-foreground">49.4% of daily budget</p>
            </div>
          </motion.div>

          <motion.div className="glass-card rounded-xl border border-border/30 p-6" whileHover={{ y: -4 }}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Projected</h3>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-foreground">$498.22</p>
              <motion.div
                className="w-full h-2 rounded-full bg-muted/30"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-orange-500"
                  style={{ width: "49.8%" }}
                />
              </motion.div>
              <p className="text-xs text-yellow-500">Projected to reach warning</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Routing Policies */}
        <motion.section
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.05, delayChildren: 0.5 }}
        >
          <motion.h2
            className="text-2xl font-bold text-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Routing Policies
          </motion.h2>
          <motion.p
            className="text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Define custom rules for model selection and traffic routing
          </motion.p>

          <PolicyEditor />
        </motion.section>
      </motion.div>
    </LayoutWrapper>
  )
}
