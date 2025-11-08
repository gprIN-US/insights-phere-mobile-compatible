"use client"
import { motion, AnimatePresence } from "framer-motion"
import { X, AlertCircle, CheckCircle, Info, TrendingUp } from "lucide-react"

const NOTIFICATIONS = [
  {
    id: 1,
    type: "error",
    title: "High Latency Detected",
    message: "GPT-4 API showing P95 latency of 850ms",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "success",
    title: "Auto-scaling Activated",
    message: "Successfully scaled to handle 2x traffic increase",
    time: "15 min ago",
  },
  {
    id: 3,
    type: "info",
    title: "New Model Available",
    message: "Claude 3 Opus now available in your region",
    time: "1 hour ago",
  },
  {
    id: 4,
    type: "warning",
    title: "Budget Threshold",
    message: "Approaching 80% of monthly budget limit",
    time: "3 hours ago",
  },
]

interface NotificationsPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function NotificationsPanel({ isOpen, onClose }: NotificationsPanelProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "warning":
        return <TrendingUp className="w-5 h-5 text-yellow-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed top-auto bottom-0 left-0 right-0 sm:top-16 sm:bottom-auto sm:right-4 sm:left-auto sm:w-96 glass-card sm:rounded-xl rounded-t-xl border border-border/30 shadow-2xl z-50 overflow-hidden"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border/30">
              <h3 className="font-semibold text-foreground">Notifications</h3>
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-primary/10 transition-colors">
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Notifications List */}
            <div className="max-h-[60vh] sm:max-h-[500px] overflow-y-auto">
              {NOTIFICATIONS.map((notif, index) => (
                <motion.div
                  key={notif.id}
                  className="p-4 border-b border-border/30 hover:bg-primary/5 transition-colors cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">{getIcon(notif.type)}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-foreground">{notif.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{notif.message}</p>
                      <p className="text-xs text-muted-foreground/70 mt-2">{notif.time}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-border/30 text-center">
              <button className="text-xs text-primary hover:underline">View All Notifications</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
