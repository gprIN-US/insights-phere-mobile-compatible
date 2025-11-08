"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function DataVisualization3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: Particle[] = []
    const particleCount = 50

    // Particle class
    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
      angle: number
      angularVelocity: number
      life: number
      maxLife: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 2
        this.vy = (Math.random() - 0.5) * 2
        this.size = Math.random() * 3 + 1
        const colors = ["rgba(99, 102, 241, 0.6)", "rgba(158, 150, 211, 0.6)", "rgba(180, 173, 255, 0.6)"]
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.angle = Math.random() * Math.PI * 2
        this.angularVelocity = (Math.random() - 0.5) * 0.05
        this.maxLife = Math.random() * 2 + 3
        this.life = this.maxLife
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.angle += this.angularVelocity
        this.life -= 0.016 // ~60fps
        this.size *= 0.995

        // Wrap around edges
        if (this.x < 0) this.x = canvas.width
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.y = canvas.height
        if (this.y > canvas.height) this.y = 0
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save()
        ctx.globalAlpha = (this.life / this.maxLife) * 0.8
        ctx.translate(this.x, this.y)
        ctx.rotate(this.angle)

        // Draw hexagon particle
        ctx.fillStyle = this.color
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2
          const x = Math.cos(angle) * this.size
          const y = Math.sin(angle) * this.size
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.fill()

        ctx.restore()
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    let animationFrameId: number

    const animate = () => {
      // Clear canvas with fade effect
      ctx.fillStyle = "rgba(13, 27, 42, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw connecting lines
      ctx.strokeStyle = "rgba(99, 102, 241, 0.1)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.globalAlpha = 1 - distance / 100
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update()
        particles[i].draw(ctx)

        // Remove dead particles and add new ones
        if (particles[i].life <= 0) {
          particles.splice(i, 1)
          if (Math.random() > 0.3) {
            particles.push(new Particle())
          }
        }
      }

      ctx.globalAlpha = 1

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <motion.div
      className="glass-card rounded-xl border border-border/30 overflow-hidden h-80"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-sm font-semibold text-foreground">Data Network Visualization</h3>
        <p className="text-xs text-muted-foreground mt-1">Real-time request flow</p>
      </div>
      <canvas ref={canvasRef} className="w-full h-full" />
    </motion.div>
  )
}
