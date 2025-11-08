"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageSquare, X, Send, Sparkles } from "lucide-react"

const AI_INSIGHTS = [
  "Dashboard health: Good. 12847 requests served today with minimal latency variance. Cost projection: $11622.60 this month.",
  "OpenAI provider showing 15% higher P95 latency than usual. Consider switching traffic to Anthropic for cost optimization.",
  "Error spike detected in last 30 minutes from GPT-4 model. Auto-fallback to GPT-3.5 activated successfully.",
  "Your most efficient model configuration: GPT-3.5-turbo with temperature 0.7 achieves 98.5% success rate at $0.002/1K tokens.",
  "Recommendation: Increase rate limits for Anthropic. Current usage at 78% capacity with growing demand trend.",
]

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: "user" | "ai"; content: string }>>([])
  const [input, setInput] = useState("")
  const [currentInsight, setCurrentInsight] = useState(0)

  const handleSend = () => {
    if (!input.trim()) return

    setMessages((prev) => [...prev, { role: "user", content: input }])

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", content: AI_INSIGHTS[currentInsight % AI_INSIGHTS.length] }])
      setCurrentInsight((prev) => (prev + 1) % AI_INSIGHTS.length)
    }, 800)

    setInput("")
  }

  const handleGetInsight = () => {
    setMessages((prev) => [...prev, { role: "ai", content: AI_INSIGHTS[currentInsight % AI_INSIGHTS.length] }])
    setCurrentInsight((prev) => (prev + 1) % AI_INSIGHTS.length)
  }

  return (
    <>
      {/* Chatbot Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
      </motion.button>

      {/* Chatbot Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              className="fixed bottom-0 left-0 right-0 sm:bottom-6 sm:right-6 sm:left-auto sm:w-96 h-[90vh] sm:h-[600px] glass-card sm:rounded-xl rounded-t-xl border border-border/30 shadow-2xl z-50 flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border/30">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">AI Insights</h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-primary/10 transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-muted-foreground text-sm py-8">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 text-primary/50" />
                    <p>Ask me anything about your dashboard metrics and performance.</p>
                    <button
                      onClick={handleGetInsight}
                      className="mt-4 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm"
                    >
                      Get AI Insight
                    </button>
                  </div>
                )}

                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-lg p-3 ${
                        msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border/30">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Ask about metrics..."
                    className="flex-1 px-3 py-2 bg-background/50 border border-border/30 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <button
                    onClick={handleSend}
                    className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleGetInsight}
                  className="mt-2 w-full px-3 py-1.5 text-xs text-primary hover:bg-primary/10 rounded-lg transition-colors"
                >
                  Generate Insight
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
