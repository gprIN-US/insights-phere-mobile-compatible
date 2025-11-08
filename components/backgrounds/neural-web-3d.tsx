"use client"

import { useEffect, useRef } from "react"

interface Node {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
}

export function NeuralWeb3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const mouseRef = useRef({ x: 0, y: 0, isHovering: false })
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true })
    if (!ctx) return

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const isMobile = window.innerWidth < 768
    const nodeCount = isMobile ? 20 : 40

    // Initialize nodes
    nodesRef.current = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * 500,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      vz: (Math.random() - 0.5) * 0.3,
    }))

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        isHovering: true,
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          isHovering: true,
        }
      }
    }

    const handleTouchEnd = () => {
      mouseRef.current.isHovering = false
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("touchmove", handleTouchMove, { passive: true })
    window.addEventListener("touchend", handleTouchEnd)

    // Animation loop
    const animate = () => {
      ctx.fillStyle = "rgba(3, 7, 18, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const nodes = nodesRef.current
      const mouse = mouseRef.current

      // Update and draw nodes
      nodes.forEach((node, i) => {
        // Update position
        node.x += node.vx
        node.y += node.vy
        node.z += node.vz

        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1
        if (node.z < 0 || node.z > 500) node.vz *= -1

        // Mouse interaction
        if (mouse.isHovering) {
          const dx = mouse.x - node.x
          const dy = mouse.y - node.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 150) {
            const force = (150 - dist) / 150
            node.x -= dx * force * 0.02
            node.y -= dy * force * 0.02
          }
        }

        // Calculate size based on depth
        const scale = 1 - node.z / 1000
        const size = 2 + scale * 2

        // Draw node
        const opacity = 0.3 + scale * 0.4
        ctx.fillStyle = `rgba(0, 122, 255, ${opacity})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2)
        ctx.fill()

        // Add glow on hover
        if (mouse.isHovering) {
          const dx = mouse.x - node.x
          const dy = mouse.y - node.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 100) {
            const glowOpacity = (100 - dist) / 100
            ctx.shadowBlur = 20
            ctx.shadowColor = `rgba(0, 122, 255, ${glowOpacity})`
            ctx.fillStyle = `rgba(0, 122, 255, ${glowOpacity * 0.5})`
            ctx.beginPath()
            ctx.arc(node.x, node.y, size + 4, 0, Math.PI * 2)
            ctx.fill()
            ctx.shadowBlur = 0
          }
        }

        // Draw connections
        nodes.forEach((otherNode, j) => {
          if (i >= j) return

          const dx = otherNode.x - node.x
          const dy = otherNode.y - node.y
          const dz = otherNode.z - node.z
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (dist < 150) {
            const opacity = ((150 - dist) / 150) * 0.15
            ctx.strokeStyle = `rgba(0, 122, 255, ${opacity})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(otherNode.x, otherNode.y)
            ctx.stroke()
          }
        })
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />
}
