"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { BarChart3, Activity, Flag as Flask, Settings, Zap, X } from "lucide-react"

const navItems = [
  { href: "/", label: "Overview", icon: BarChart3 },
  { href: "/traces", label: "Traces", icon: Activity },
  { href: "/experiments", label: "Experiments", icon: Flask },
  { href: "/settings", label: "Settings", icon: Settings },
]

interface MainNavProps {
  isMobileOpen?: boolean
  onClose?: () => void
}

export function MainNav({ isMobileOpen = false, onClose }: MainNavProps) {
  const pathname = usePathname()

  return (
    <>
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.nav
        initial={false}
        animate={{ x: isMobileOpen ? 0 : "-100%" }}
        className="glass-card fixed left-0 top-0 h-screen w-56 border-r border-border/30 p-6 flex flex-col z-50 lg:translate-x-0 lg:z-30"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-primary/10 transition-colors lg:hidden"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Logo */}
        <div className="mb-12">
          <Link href="/" className="flex items-center gap-3 group" onClick={onClose}>
            <motion.div
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Zap className="w-6 h-6 text-primary-foreground" />
            </motion.div>
            <span className="gradient-text font-bold text-lg">InsightSphere</span>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="space-y-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <motion.div key={item.href} whileHover={{ x: 4 }}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative group ${
                    isActive ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
                    />
                  )}
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-border/20 text-xs text-muted-foreground">
          <p>v1.0 • Real-time AI Analytics</p>
        </div>
      </motion.nav>
    </>
  )
}
