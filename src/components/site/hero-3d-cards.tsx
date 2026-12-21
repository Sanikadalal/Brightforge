"use client"

import { useEffect, useRef, useState } from "react"
import { Bot, Database, Layers, Zap } from "lucide-react"

/**
 * Centered, non-overlapping 3D Isometric Stacked Software Architecture Deck.
 * Placed cleanly in document flow below the hero CTAs so zero text is ever obscured.
 * Uses pure GPU `transform` + direct ref updates on pointer move (zero per-frame re-renders).
 */
export function Hero3DCards() {
  const stageRef = useRef<HTMLDivElement>(null)
  const deckRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    let rafId = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const update = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08

      if (deckRef.current) {
        deckRef.current.style.transform = `perspective(1400px) rotateX(${(54 - currentY * 14).toFixed(2)}deg) rotateZ(${(-28 + currentX * 16).toFixed(2)}deg)`
      }

      if (
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001
      ) {
        rafId = requestAnimationFrame(update)
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      targetX = (e.clientX - rect.left) / rect.width - 0.5
      targetY = (e.clientY - rect.top) / rect.height - 0.5
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    const el = stageRef.current
    el?.addEventListener("pointermove", onPointerMove, { passive: true })
    el?.addEventListener("pointerleave", onPointerLeave, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      el?.removeEventListener("pointermove", onPointerMove)
      el?.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [])

  const gap = expanded ? 72 : 44

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="relative mx-auto mt-12 flex h-[280px] w-full max-w-[680px] items-center justify-center sm:mt-14 sm:h-[320px]"
    >
      {/* Subtle grounded shadow ellipse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 h-20 w-[340px] rounded-full bg-black/[0.08] blur-2xl sm:w-[440px]"
      />

      {/* True 3D isometric stacked deck */}
      <div
        ref={deckRef}
        className="relative h-[180px] w-[280px] will-change-transform sm:h-[210px] sm:w-[360px]"
        style={{
          transform: "perspective(1400px) rotateX(54deg) rotateZ(-28deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Layer 1 (Bottom): Database & Ownership */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-[24px] border border-white/15 bg-[#111111] p-5 text-white shadow-[0_24px_50px_rgb(0_0_0/0.35)]"
          style={{
            transform: `translateZ(${-gap}px)`,
            transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-white/80">
              <Database className="size-3.5 text-[#60a5fa]" />
              01 · Data &amp; API
            </span>
            <span className="font-mono text-[10px] text-white/45">
              100% owned
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <span className="h-8 rounded-lg border border-white/10 bg-white/[0.06]" />
            <span className="h-8 rounded-lg border border-white/10 bg-white/[0.06]" />
            <span className="h-8 rounded-lg border border-white/10 bg-white/[0.06]" />
          </div>
          <p className="font-mono text-[10px] text-white/50">
            PostgreSQL · Webhooks · Cloud
          </p>
        </div>

        {/* Layer 2 (Middle): AI Agents & Automation */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-[24px] border border-emerald-400/35 bg-[#18211e]/92 p-5 text-white shadow-[0_20px_40px_rgb(0_0_0/0.28)] backdrop-blur-md"
          style={{
            transform: "translateZ(0px)",
            transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-emerald-300">
              <Bot className="size-3.5" />
              02 · AI &amp; Automation
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
              <Zap className="size-2.5 fill-current" />
              1.2s
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-12 rounded-full bg-emerald-400/70" />
            <span className="h-2 flex-1 rounded-full bg-white/15" />
            <span className="h-2 w-8 rounded-full bg-[#60a5fa]/80" />
          </div>
          <p className="font-mono text-[10px] text-white/65">
            WhatsApp → AI qualifies → Auto follow-up
          </p>
        </div>

        {/* Layer 3 (Top): Clean Client Interface */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-[24px] border border-black/12 bg-white/95 p-5 text-[#141414] shadow-[0_24px_48px_rgb(0_0_0/0.14)] backdrop-blur-md"
          style={{
            transform: `translateZ(${gap}px)`,
            transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#141414]">
              <Layers className="size-3.5 text-[#141414]" />
              03 · Client Interface
            </span>
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg bg-[#f3f3f3] px-3 py-2">
              <span className="h-2 w-20 rounded-full bg-[#141414]/80" />
              <span className="h-2 w-10 rounded-full bg-emerald-500/70" />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#f3f3f3] px-3 py-2">
              <span className="h-2 w-24 rounded-full bg-[#141414]/50" />
              <span className="h-2 w-8 rounded-full bg-[#2e5bff]/70" />
            </div>
          </div>
          <p className="font-mono text-[10px] text-[#666666]">
            Custom CRM · Web App · Landing Site
          </p>
        </div>
      </div>

      {/* Subtle hint underneath */}
      <p className="pointer-events-none absolute bottom-0 font-mono text-[11px] text-[#888888]">
        Hover to expand stack · 3D interactive architecture
      </p>
    </div>
  )
}
