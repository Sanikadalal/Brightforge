"use client"

import { useEffect, useState } from "react"
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Layers,
  MousePointer2,
  Smartphone,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Tilt3D } from "./tilt-3d"

const views = [
  {
    id: "crm",
    label: "Custom CRM",
    icon: Layers,
    headline: "Leads move automatically from chat to closed.",
    metric: "3.2× faster follow-ups",
  },
  {
    id: "web",
    label: "Landing website",
    icon: Globe,
    headline: "Built to turn mobile visitors into WhatsApp enquiries.",
    metric: "Sub-second load",
  },
  {
    id: "app",
    label: "Web & mobile app",
    icon: Smartphone,
    headline: "One live system synced across your team’s phones.",
    metric: "Real-time sync",
  },
] as const

type ViewId = (typeof views)[number]["id"]

export function ButterProductShowcase() {
  const [active, setActive] = useState<ViewId>("crm")
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    const id = window.setInterval(() => {
      setActive((curr) => {
        const idx = views.findIndex((v) => v.id === curr)
        return views[(idx + 1) % views.length].id
      })
    }, 4500)

    return () => window.clearInterval(id)
  }, [paused])

  const current = views.find((v) => v.id === active) ?? views[0]

  return (
    <div
      className="mb-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left: Crisp headline + interactive mode switcher */}
      <div className="max-w-[500px]">
        <p className="font-mono text-[12px] text-[#666666]">
          Interactive product showcase
        </p>
        <h2 className="mt-2 text-[clamp(30px,4vw,52px)] leading-[1.03] font-medium tracking-[-0.04em] text-[#141414]">
          Custom CRMs, web apps &amp; landing websites built to convert.
        </h2>
        <p className="mt-4 text-[16px] leading-[1.58] text-[#5c5c5c]">
          {current.headline}
        </p>

        {/* Pill selector */}
        <div className="mt-7 flex flex-wrap gap-2">
          {views.map((view) => {
            const Icon = view.icon
            const isSelected = view.id === active
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setActive(view.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-250",
                  isSelected
                    ? "bg-[#141414] text-white"
                    : "border border-black/10 bg-white text-[#525252] hover:bg-[#efefef] hover:text-[#141414]"
                )}
              >
                <Icon className="size-3.5" />
                {view.label}
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex items-center gap-3 font-mono text-[12px] text-[#666666]">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span>{current.metric}</span>
        </div>
      </div>

      {/* Right: Kinetic 3D interactive browser frame */}
      <Tilt3D
        intensity={6}
        className="relative min-h-[360px] overflow-hidden rounded-[28px] border border-black/10 bg-[#111111] p-5 text-white shadow-[0_36px_80px_-30px_rgb(0_0_0/0.4)] sm:min-h-[400px] sm:p-7"
      >
        {/* Subtle top ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[460px] -translate-x-1/2 rounded-full bg-[#2e5bff]/22 blur-3xl"
        />

        {/* Window bar */}
        <div className="relative z-10 mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
          </div>
          <span className="rounded-full bg-white/8 px-3 py-0.5 font-mono text-[10px] text-white/70">
            {active === "crm"
              ? "crm.brightforge.in"
              : active === "web"
                ? "launch.brightforge.in"
                : "app.brightforge.in"}
          </span>
          <span className="font-mono text-[10px] text-emerald-300">Live</span>
        </div>

        {/* Stacked animated views */}
        <div className="relative z-10 min-h-[270px]">
          {/* VIEW 1: Animated CRM Pipeline + Bars */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              active === "crm"
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            )}
          >
            <div className="grid grid-cols-3 gap-2.5">
              {["New", "Qualified", "Won"].map((col, idx) => (
                <div
                  key={col}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
                >
                  <p className="font-mono text-[10px] text-white/50">{col}</p>
                  <div className="mt-2 h-12 rounded-lg border border-white/8 bg-white/[0.04] p-2">
                    <div
                      className={cn(
                        "h-2 rounded-full",
                        idx === 0
                          ? "w-10 bg-white/35"
                          : idx === 1
                            ? "w-12 bg-[#60a5fa]/70"
                            : "w-14 bg-emerald-400/80"
                      )}
                    />
                    <div className="mt-2 h-1.5 w-8 rounded-full bg-white/20" />
                  </div>
                </div>
              ))}
            </div>

            {/* Moving lead pill across columns */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#181818] px-3 py-3">
              <div className="showcase-lead-move flex w-[34%] items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-[11px] font-medium text-emerald-200">
                <span className="size-1.5 rounded-full bg-emerald-300" />
                <span className="truncate">New lead synced</span>
              </div>
            </div>

            {/* Animated bar chart */}
            <div className="flex items-end justify-between gap-2 rounded-xl border border-white/10 bg-[#181818] p-4">
              <div className="flex items-center gap-2 text-[12px] text-white/75">
                <BarChart3 className="size-4 text-emerald-300" />
                <span>Monthly conversions</span>
              </div>
              <div className="flex h-12 items-end gap-1.5">
                {[0.45, 0.72, 0.58, 0.88, 1].map((h, i) => (
                  <span
                    key={i}
                    className="showcase-bar w-3 rounded-t-sm bg-gradient-to-t from-[#2e5bff] to-emerald-400"
                    style={{
                      height: `${Math.round(h * 100)}%`,
                      animationDelay: `${i * 0.14}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* VIEW 2: Animated Landing Website + Clicking Cursor */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              active === "web"
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            )}
          >
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#1b1b1b] to-[#121212] p-6">
              <div className="h-2.5 w-20 rounded-full bg-white/20" />
              <div className="mt-4 space-y-2">
                <div className="h-4 w-3/4 rounded-full bg-white/90" />
                <div className="h-4 w-1/2 rounded-full bg-white/60" />
              </div>
              <div className="mt-6 flex items-center gap-3">
                <div className="showcase-cta-press relative inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[12px] font-medium text-[#111111]">
                  Message on WhatsApp
                  <ArrowUpRight className="size-3.5" />
                  {/* Animated pointer cursor */}
                  <MousePointer2
                    aria-hidden="true"
                    className="showcase-cursor absolute -right-2 -bottom-4 size-5 fill-white text-[#111111] drop-shadow-md"
                  />
                </div>
                <span className="h-10 w-24 rounded-full border border-white/15 bg-white/5" />
              </div>
            </div>

            {/* Popping confirmation toast */}
            <div className="showcase-toast flex items-center justify-between gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-4 py-3 text-[12px]">
              <span className="flex items-center gap-2 font-medium text-emerald-200">
                <CheckCircle2 className="size-4 text-emerald-300" />
                New WhatsApp enquiry received!
              </span>
              <span className="font-mono text-[10px] text-emerald-300/80">
                Saved to CRM
              </span>
            </div>
          </div>

          {/* VIEW 3: Synced Desktop + Mobile Web App */}
          <div
            className={cn(
              "absolute inset-0 grid grid-cols-[1.2fr_0.8fr] items-center gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              active === "app"
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0"
            )}
          >
            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#181818] p-4">
              <p className="font-mono text-[10px] text-white/50">
                Team web dashboard
              </p>
              <div className="space-y-2">
                {["Site visit booked · 10:30 AM", "Invoice PDF approved", "AI replied to 12 chats"].map(
                  (row) => (
                    <div
                      key={row}
                      className="flex items-center gap-2 rounded-lg border border-white/8 bg-[#121212] px-3 py-2 text-[11px] text-white/85"
                    >
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      <span className="truncate">{row}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Floating phone frame */}
            <div className="showcase-phone-float mx-auto flex h-[220px] w-[124px] flex-col justify-between rounded-[24px] border border-white/20 bg-[#141414] p-2.5 shadow-2xl">
              <div className="mx-auto h-1.5 w-10 rounded-full bg-white/20" />
              <div className="space-y-2">
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-2 text-[9px] text-emerald-200">
                  Synced live
                </div>
                <div className="h-12 rounded-xl bg-white/[0.06] p-2">
                  <div className="h-1.5 w-12 rounded-full bg-white/40" />
                  <div className="mt-1.5 h-1.5 w-8 rounded-full bg-white/20" />
                </div>
                <div className="h-10 rounded-xl bg-white/[0.06]" />
              </div>
              <div className="mx-auto h-1 w-8 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </Tilt3D>
    </div>
  )
}
