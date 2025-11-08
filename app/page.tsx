"use client"

import { motion } from "framer-motion"
import { LayoutWrapper } from "@/components/layout/layout-wrapper"
import { AnimatedGridBackground } from "@/components/ui/animated-grid-background"
import { StatCard } from "@/components/ui/stat-card"
import { LatencyChart } from "@/components/charts/latency-chart"
import { ProviderHealth } from "@/components/charts/provider-health"
import { CostChart } from "@/components/charts/cost-chart"
import { LiveIndicator } from "@/components/realtime/live-indicator"
import { DataVisualization3D } from "@/components/3d/data-visualization"
import { MetricGauge } from "@/components/ui/metric-gauge"
import { FloatingCard } from "@/components/animations/floating-card"
import { useRealtime } from "@/hooks/use-realtime"
import { useMetricsSelector } from "@/hooks/use-metrics-selector"
import { Zap, TrendingUp, AlertCircle, Gauge } from "lucide-react"

export default function Overview() {
  const { metrics, isConnected, lastUpdate } = useRealtime()
  const { p50, p95, tps, errorRate, avgCost } = useMetricsSelector(metrics)

  return (
    <>
      <AnimatedGridBackground />
      <LayoutWrapper>
        <motion.div
          className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Page Header */}
          <motion.div
            className="flex flex-col sm:flex-row items-start justify-between gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-foreground">Overview</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Real-time AI model monitoring and analytics</p>
            </div>
            <LiveIndicator isConnected={isConnected} lastUpdate={lastUpdate} />
          </motion.div>

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
          >
            <StatCard
              label="Latency P50"
              value={`${p50}ms`}
              icon={<Gauge className="w-5 h-5 sm:w-6 sm:h-6" />}
              trend={{ value: 3, direction: "down" }}
              delay={0}
            />
            <StatCard
              label="Requests/sec"
              value={`${tps}`}
              icon={<Zap className="w-5 h-5 sm:w-6 sm:h-6" />}
              trend={{ value: 12, direction: "up" }}
              delay={0.1}
            />
            <StatCard
              label="Error Rate"
              value={`${errorRate}%`}
              icon={<AlertCircle className="w-5 h-5 sm:w-6 sm:h-6" />}
              trend={{ value: 8, direction: "down" }}
              delay={0.2}
            />
            <StatCard
              label="Cost/min"
              value={`$${avgCost}`}
              icon={<TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />}
              trend={{ value: 2, direction: "up" }}
              delay={0.3}
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.4 }}
          >
            <LatencyChart />
            <CostChart />
          </motion.div>

          {/* Provider Health */}
          <motion.div
            className="grid grid-cols-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <ProviderHealth />
          </motion.div>

          {/* 3D Data Visualization */}
          <DataVisualization3D />

          <motion.div
            className="glass-card rounded-xl border border-border/30 p-4 sm:p-6 lg:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-6 sm:mb-8">Performance Gauges</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              <FloatingCard delay={0.1} index={0}>
                <MetricGauge value={p50} max={1000} label="P50 Latency" unit="ms" delay={0} />
              </FloatingCard>
              <FloatingCard delay={0.2} index={1}>
                <MetricGauge
                  value={p95}
                  max={1000}
                  label="P95 Latency"
                  unit="ms"
                  color="oklch(0.65 0.25 200)"
                  delay={1}
                />
              </FloatingCard>
              <FloatingCard delay={0.3} index={2}>
                <MetricGauge
                  value={Math.min(Number.parseFloat(errorRate as any) * 10, 100)}
                  max={100}
                  label="Error Rate"
                  unit="%"
                  color="oklch(0.68 0.22 150)"
                  delay={2}
                />
              </FloatingCard>
              <FloatingCard delay={0.4} index={0}>
                <MetricGauge
                  value={Math.min(Number.parseFloat(avgCost as any) * 1000, 100)}
                  max={100}
                  label="Cost Index"
                  unit="%"
                  color="oklch(0.6 0.26 280)"
                  delay={3}
                />
              </FloatingCard>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <motion.div className="glass-card rounded-xl border border-border/30 p-4 sm:p-6" whileHover={{ y: -4 }}>
              <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">
                Active Models
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-accent">8</p>
              <p className="text-xs text-muted-foreground mt-2">+2 in staging</p>
            </motion.div>

            <motion.div className="glass-card rounded-xl border border-border/30 p-4 sm:p-6" whileHover={{ y: -4 }}>
              <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">
                Success Rate
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-accent">99.88%</p>
              <p className="text-xs text-muted-foreground mt-2">All providers</p>
            </motion.div>

            <motion.div className="glass-card rounded-xl border border-border/30 p-4 sm:p-6" whileHover={{ y: -4 }}>
              <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">
                Avg Response
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-accent">287ms</p>
              <p className="text-xs text-muted-foreground mt-2">All routes combined</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </LayoutWrapper>
    </>
  )
}
