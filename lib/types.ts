export interface AIRequest {
  ts: string
  requestId: string
  model: string
  latencyMs: number
  inputTokens: number
  outputTokens: number
  costUsd: number
  status: "ok" | "error"
  provider: "openai" | "anthropic" | "groq" | "cohere"
  trace: {
    spanId: string
    parentId: string | null
    name: string
    durationMs: number
  }
}

export interface MetricsSnapshot {
  timestamp: string
  p50Latency: number
  p95Latency: number
  throughput: number
  errorRate: number
  avgCost: number
  totalRequests: number
}

export interface RingBuffer<T> {
  values: T[]
  maxSize: number
  index: number
}

export interface StoreState {
  requests: AIRequest[]
  metrics: MetricsSnapshot | null
  isConnected: boolean
  lastUpdate: string
}
