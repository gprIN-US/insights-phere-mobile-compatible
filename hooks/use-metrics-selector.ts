"use client"

import { useMemo } from "react"
import type { MetricsSnapshot } from "@/lib/types"

export function useMetricsSelector(metrics: MetricsSnapshot | null) {
  return useMemo(() => {
    if (!metrics) {
      return {
        p50: 0,
        p95: 0,
        tps: 0,
        errorRate: 0,
        avgCost: 0,
      }
    }

    return {
      p50: Math.round(metrics.p50Latency),
      p95: Math.round(metrics.p95Latency),
      tps: Math.round(metrics.throughput),
      errorRate: metrics.errorRate.toFixed(2),
      avgCost: metrics.avgCost.toFixed(4),
    }
  }, [metrics])
}
