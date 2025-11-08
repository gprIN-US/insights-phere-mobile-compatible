"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import type { AIRequest, MetricsSnapshot } from "@/lib/types"

interface UseRealtimeOptions {
  url?: string
  reconnectInterval?: number
}

export function useRealtime(options: UseRealtimeOptions = {}) {
  const [requests, setRequests] = useState<AIRequest[]>([])
  const [metrics, setMetrics] = useState<MetricsSnapshot | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<string>("")
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const connect = useCallback(() => {
    try {
      // Mock WebSocket connection - in production, replace with real WS URL
      console.log("[v0] Attempting WebSocket connection")
      setIsConnected(true)

      // Simulate real-time data stream
      const interval = setInterval(() => {
        const newRequest: AIRequest = {
          ts: new Date().toISOString(),
          requestId: `r_${Math.random().toString(36).substr(2, 9)}`,
          model: ["gpt-4o", "claude-3.5", "groq-mixtral"][Math.floor(Math.random() * 3)],
          latencyMs: Math.floor(Math.random() * 1000 + 100),
          inputTokens: Math.floor(Math.random() * 1000 + 100),
          outputTokens: Math.floor(Math.random() * 500 + 50),
          costUsd: Math.random() * 0.02 + 0.0001,
          status: Math.random() > 0.02 ? "ok" : "error",
          provider: ["openai", "anthropic", "groq"][Math.floor(Math.random() * 3)] as any,
          trace: {
            spanId: `s${Math.random().toString(36).substr(2, 5)}`,
            parentId: null,
            name: "generate",
            durationMs: Math.floor(Math.random() * 1000 + 100),
          },
        }

        setRequests((prev) => [newRequest, ...prev.slice(0, 49)])
        setLastUpdate(new Date().toLocaleTimeString())

        // Update metrics
        const allLatencies = [newRequest.latencyMs]
        const avgCost = (Math.random() * 0.01 + 0.001).toFixed(4)

        setMetrics({
          timestamp: new Date().toISOString(),
          p50Latency: newRequest.latencyMs,
          p95Latency: Math.floor(newRequest.latencyMs * 1.5),
          throughput: Math.floor(Math.random() * 1000 + 500),
          errorRate: Math.random() * 0.5,
          avgCost: Number.parseFloat(avgCost as string),
          totalRequests: Math.floor(Math.random() * 50000 + 40000),
        })
      }, 2000)

      return () => {
        clearInterval(interval)
      }
    } catch (error) {
      console.error("[v0] WebSocket connection failed:", error)
      setIsConnected(false)
    }
  }, [])

  useEffect(() => {
    const cleanup = connect()

    return () => {
      if (cleanup) cleanup()
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current)
      }
    }
  }, [connect])

  return {
    requests,
    metrics,
    isConnected,
    lastUpdate,
  }
}
