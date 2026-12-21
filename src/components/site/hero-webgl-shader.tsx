"use client"

import { useEffect, useRef } from "react"

type Pulse = {
  horizontal: boolean
  lane: number
  t: number
  speed: number
  emerald: boolean
}

/**
 * Crisp, modern architectural 3D perspective dot/line grid with subtle live signal pulses.
 * Zero cloudy gradients, zero React re-renders per frame, pauses offscreen.
 */
export function HeroWebGLShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let width = 0
    let height = 0
    let isVisible = true
    let rafId = 0

    // Cursor position in canvas coordinates (-1000 when outside).
    let mx = -1000
    let my = -1000
    let targetMx = -1000
    let targetMy = -1000

    // Subtle travelling data pulses along grid lines.
    const pulses: Pulse[] = Array.from({ length: 12 }, (_, i) => ({
      horizontal: i % 2 === 0,
      lane: (i * 3) % 14,
      t: (i * 0.17) % 1,
      speed: 0.0014 + (i % 4) * 0.00055,
      emerald: i % 3 === 0,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      // Smooth cursor interpolation.
      if (targetMx > -500) {
        if (mx < -500) {
          mx = targetMx
          my = targetMy
        } else {
          mx += (targetMx - mx) * 0.08
          my += (targetMy - my) * 0.08
        }
      } else {
        mx = -1000
        my = -1000
      }

      // 1. Crisp minimal studio grid lines fading gently toward edges.
      const step = width < 640 ? 44 : 58
      const cols = Math.ceil(width / step) + 1
      const rows = Math.ceil(height / step) + 1

      ctx.lineWidth = 1

      // Vertical lines
      for (let c = 0; c < cols; c++) {
        const x = c * step
        const distFade = 1 - Math.abs(x / width - 0.5) * 1.35
        if (distFade <= 0.05) continue
        ctx.strokeStyle = `rgba(20, 20, 20, ${(distFade * 0.055).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      // Horizontal lines
      for (let r = 0; r < rows; r++) {
        const y = r * step
        const distFade = 1 - Math.abs(y / height - 0.45) * 1.45
        if (distFade <= 0.05) continue
        ctx.strokeStyle = `rgba(20, 20, 20, ${(distFade * 0.055).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // 2. Interactive cursor-reactive grid intersections (crisp micro-plus nodes).
      const radius = 190
      for (let r = 0; r < rows; r++) {
        const y = r * step
        for (let c = 0; c < cols; c++) {
          const x = c * step
          const dx = x - mx
          const dy = y - my
          const d = Math.hypot(dx, dy)
          if (d < radius) {
            const strength = 1 - d / radius
            const alpha = strength * 0.55
            ctx.fillStyle = `rgba(16, 185, 129, ${(alpha * 0.8).toFixed(3)})`
            ctx.beginPath()
            ctx.arc(x, y, 1.5 + strength * 2.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      // 3. Soft subtle animated pulses travelling quietly along grid lanes.
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i]
        if (!prefersReduced) {
          p.t += p.speed
          if (p.t > 1.15) {
            p.t = -0.15
            p.lane = (p.lane + 5) % (p.horizontal ? Math.max(2, rows - 2) : Math.max(2, cols - 2))
          }
        }

        const color = p.emerald ? "16, 185, 129" : "20, 20, 20"

        if (p.horizontal) {
          const y = (p.lane % Math.max(1, rows - 1) + 1) * step
          const xHead = p.t * width
          const len = 84
          const grad = ctx.createLinearGradient(xHead - len, y, xHead, y)
          grad.addColorStop(0, `rgba(${color}, 0)`)
          grad.addColorStop(1, `rgba(${color}, 0.34)`)
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(xHead - len, y)
          ctx.lineTo(xHead, y)
          ctx.stroke()
        } else {
          const x = (p.lane % Math.max(1, cols - 1) + 1) * step
          const yHead = p.t * height
          const len = 76
          const grad = ctx.createLinearGradient(x, yHead - len, x, yHead)
          grad.addColorStop(0, `rgba(${color}, 0)`)
          grad.addColorStop(1, `rgba(${color}, 0.28)`)
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(x, yHead - len)
          ctx.lineTo(x, yHead)
          ctx.stroke()
        }
      }

      // 4. Soft bottom fade so hero blends seamlessly into #F7F7F7.
      const fadeBottom = ctx.createLinearGradient(0, height * 0.72, 0, height)
      fadeBottom.addColorStop(0, "rgba(247, 247, 247, 0)")
      fadeBottom.addColorStop(1, "rgba(247, 247, 247, 1)")
      ctx.fillStyle = fadeBottom
      ctx.fillRect(0, height * 0.72, width, height * 0.28)

      // Center quiet readability halo behind typography.
      const center = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        20,
        width * 0.5,
        height * 0.48,
        Math.min(width * 0.42, 420)
      )
      center.addColorStop(0, "rgba(247, 247, 247, 0.88)")
      center.addColorStop(1, "rgba(247, 247, 247, 0)")
      ctx.fillStyle = center
      ctx.fillRect(0, 0, width, height)

      if (!prefersReduced && isVisible) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (e.clientY > rect.bottom || e.clientY < rect.top) {
        targetMx = -1000
        targetMy = -1000
        return
      }
      targetMx = e.clientX - rect.left
      targetMy = e.clientY - rect.top
    }

    const onPointerLeave = () => {
      targetMx = -1000
      targetMy = -1000
    }

    resize()
    draw()

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true
        if (visible && !isVisible) {
          isVisible = true
          if (!prefersReduced) rafId = requestAnimationFrame(draw)
        } else if (!visible) {
          isVisible = false
          cancelAnimationFrame(rafId)
        }
      },
      { threshold: 0.01 }
    )
    observer.observe(canvas)

    window.addEventListener("resize", resize, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("mouseleave", onPointerLeave)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mouseleave", onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
