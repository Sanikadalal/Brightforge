"use client"

import { useEffect, useRef } from "react"

type Vec3 = { x: number; y: number; z: number }

/** Generates evenly distributed points on a 3D Fibonacci sphere. */
function buildSphereNodes(count: number, radius: number): Vec3[] {
  const nodes: Vec3[] = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i
    nodes.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    })
  }
  return nodes
}

export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    // Build two concentric 3D architectural shells (outer lattice + inner core).
    const outerNodes = buildSphereNodes(58, 1)
    const innerNodes = buildSphereNodes(22, 0.56)

    // Precompute edges so zero distance allocation happens per frame.
    const outerEdges: [number, number][] = []
    for (let i = 0; i < outerNodes.length; i++) {
      for (let j = i + 1; j < outerNodes.length; j++) {
        const dx = outerNodes[i].x - outerNodes[j].x
        const dy = outerNodes[i].y - outerNodes[j].y
        const dz = outerNodes[i].z - outerNodes[j].z
        if (dx * dx + dy * dy + dz * dz < 0.42) outerEdges.push([i, j])
      }
    }

    const innerEdges: [number, number][] = []
    for (let i = 0; i < innerNodes.length; i++) {
      for (let j = i + 1; j < innerNodes.length; j++) {
        const dx = innerNodes[i].x - innerNodes[j].x
        const dy = innerNodes[i].y - innerNodes[j].y
        const dz = innerNodes[i].z - innerNodes[j].z
        if (dx * dx + dy * dy + dz * dz < 0.38) innerEdges.push([i, j])
      }
    }

    let width = 0
    let height = 0
    let radiusPx = 300
    let isVisible = true
    let rafId = 0

    // Pointer tilt targets (mutated directly, zero React re-renders).
    let targetRotX = 0.28
    let targetRotY = 0
    let currentRotX = 0.28
    let autoAngle = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      radiusPx = Math.min(width * 0.44, height * 0.56, 430)
    }

    const project = (
      p: Vec3,
      cosX: number,
      sinX: number,
      cosY: number,
      sinY: number,
      cx: number,
      cy: number
    ) => {
      // Rotate Y then X
      const x1 = p.x * cosY - p.z * sinY
      const z1 = p.z * cosY + p.x * sinY
      const y2 = p.y * cosX - z1 * sinX
      const z2 = z1 * cosX + p.y * sinX

      const fov = 3.2
      const scale = fov / (fov + z2)
      return {
        x: cx + x1 * radiusPx * scale,
        y: cy + y2 * radiusPx * scale,
        z: z2,
        scale,
      }
    }

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height)

      if (!prefersReduced) {
        autoAngle += 0.0022
      }
      currentRotX += (targetRotX - currentRotX) * 0.05
      const rotY = autoAngle + targetRotY

      const cosX = Math.cos(currentRotX)
      const sinX = Math.sin(currentRotX)
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cx = width * 0.5
      const cy = height * 0.49

      // Subtle architectural orbital ring behind the sphere.
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(autoAngle * 0.35)
      ctx.scale(1, 0.32)
      ctx.beginPath()
      ctx.arc(0, 0, radiusPx * 1.18, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(20, 20, 20, 0.075)"
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()

      // Project both shells
      const outerProj = outerNodes.map((p) =>
        project(p, cosX, sinX, cosY, sinY, cx, cy)
      )
      const innerProj = innerNodes.map((p) =>
        project(
          p,
          -cosX * 0.6,
          -sinX * 0.6,
          Math.cos(-rotY * 1.4),
          Math.sin(-rotY * 1.4),
          cx,
          cy
        )
      )

      // Draw outer geometric edges
      ctx.lineWidth = 0.9
      for (let i = 0; i < outerEdges.length; i++) {
        const [aIdx, bIdx] = outerEdges[i]
        const a = outerProj[aIdx]
        const b = outerProj[bIdx]
        const depth = Math.max(0.06, Math.min(1, (1.2 - (a.z + b.z) * 0.5) * 0.5))
        ctx.strokeStyle = `rgba(20, 20, 20, ${(depth * 0.14).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      // Draw inner neural core edges (subtle cool cobalt tint)
      ctx.lineWidth = 0.85
      for (let i = 0; i < innerEdges.length; i++) {
        const [aIdx, bIdx] = innerEdges[i]
        const a = innerProj[aIdx]
        const b = innerProj[bIdx]
        const depth = Math.max(0.08, Math.min(1, (1.1 - (a.z + b.z) * 0.5) * 0.5))
        ctx.strokeStyle = `rgba(46, 91, 255, ${(depth * 0.18).toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      // Draw outer nodes
      for (let i = 0; i < outerProj.length; i++) {
        const p = outerProj[i]
        const alpha = Math.max(0.08, Math.min(0.42, (1.25 - p.z) * 0.22))
        const r = Math.max(1.2, 2.5 * p.scale)
        ctx.fillStyle = `rgba(20, 20, 20, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw inner accent nodes (emerald + cobalt depth dots)
      for (let i = 0; i < innerProj.length; i++) {
        const p = innerProj[i]
        const alpha = Math.max(0.15, Math.min(0.55, (1.1 - p.z) * 0.35))
        const r = Math.max(1.4, 2.4 * p.scale)
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(16, 185, 129, ${alpha.toFixed(3)})`
            : `rgba(46, 91, 255, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!prefersReduced && isVisible) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      targetRotY = nx * 0.7
      targetRotX = 0.28 + ny * 0.45
    }

    resize()
    renderFrame()

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true
        if (visible && !isVisible) {
          isVisible = true
          if (!prefersReduced) rafId = requestAnimationFrame(renderFrame)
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

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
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
