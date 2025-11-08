"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, User, Shield, Key, Settings, LogOut } from "lucide-react"

interface UserAdminPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function UserAdminPanel({ isOpen, onClose }: UserAdminPanelProps) {
  const [activeTab, setActiveTab] = useState("profile")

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
              <h3 className="font-semibold text-foreground">User Settings</h3>
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-primary/10 transition-colors">
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* User Info */}
            <div className="p-4 border-b border-border/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Admin User</h4>
                  <p className="text-xs text-muted-foreground">admin@insightsphere.ai</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border/30">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "admin", label: "Admin", icon: Shield },
                { id: "license", label: "License", icon: Key },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 px-2 sm:px-4 py-3 text-xs sm:text-sm transition-colors ${
                    activeTab === tab.id
                      ? "text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-4 max-h-[50vh] sm:max-h-[400px] overflow-y-auto">
              {activeTab === "profile" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Admin User"
                      className="w-full mt-1 px-3 py-2 bg-background/50 border border-border/30 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Email</label>
                    <input
                      type="email"
                      defaultValue="admin@insightsphere.ai"
                      className="w-full mt-1 px-3 py-2 bg-background/50 border border-border/30 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Role</label>
                    <input
                      type="text"
                      defaultValue="Administrator"
                      disabled
                      className="w-full mt-1 px-3 py-2 bg-background/30 border border-border/30 rounded-lg text-sm text-muted-foreground"
                    />
                  </div>
                </div>
              )}

              {activeTab === "admin" && (
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-primary">Admin Privileges</span>
                    </div>
                    <ul className="space-y-2 text-xs text-muted-foreground">
                      <li>• Full dashboard access</li>
                      <li>• User management rights</li>
                      <li>• API key generation</li>
                      <li>• Billing & usage controls</li>
                      <li>• Model configuration</li>
                    </ul>
                  </div>
                  <button className="w-full px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors text-sm">
                    <Settings className="w-4 h-4 inline mr-2" />
                    Manage Permissions
                  </button>
                </div>
              )}

              {activeTab === "license" && (
                <div className="space-y-4">
                  <div className="p-3 bg-muted/30 rounded-lg border border-border/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">License Type</span>
                      <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">Enterprise</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Valid until: Dec 31, 2025</p>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Active Users</span>
                      <span className="text-foreground font-medium">8 / 50</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">API Requests</span>
                      <span className="text-foreground font-medium">1.2M / 5M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Storage Used</span>
                      <span className="text-foreground font-medium">24GB / 100GB</span>
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm">
                    Upgrade License
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border/30">
              <button className="w-full px-4 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors text-sm flex items-center justify-center gap-2">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
