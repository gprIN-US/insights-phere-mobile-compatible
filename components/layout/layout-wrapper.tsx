"use client"

import { useState } from "react"
import type React from "react"
import { MainNav } from "./main-nav"
import { Header } from "./header"
import { NeuralWeb3D } from "@/components/backgrounds/neural-web-3d"
import { AIChatbot } from "@/components/chatbot/ai-chatbot"

interface LayoutWrapperProps {
  children: React.ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <NeuralWeb3D />

      <MainNav isMobileOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

        <main className="flex-1 overflow-auto pt-16 px-4 sm:px-6 lg:pl-56 lg:px-0">{children}</main>
      </div>

      <AIChatbot />
    </div>
  )
}
