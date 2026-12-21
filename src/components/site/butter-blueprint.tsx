"use client"

import { useEffect, useRef, useState } from "react"
import {
  ArrowRight,
  Check,
  Code2,
  FileCheck2,
  Rocket,
  ShieldCheck,
} from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  {
    num: "01",
    phase: "Week 1",
    title: "Scope & Quote",
    body: "One 30-min call to map your workflow and lock a fixed price in writing.",
    deliverables: ["Fixed-price quote", "Screen-by-screen plan", "Exact dates"],
    icon: FileCheck2,
  },
  {
    num: "02",
    phase: "Weeks 2–4",
    title: "Build & Demos",
    body: "Weekly sprints with a live link you click through directly with the builder.",
    deliverables: ["Weekly demo link", "Direct chat access", "Milestone tracking"],
    icon: Code2,
  },
  {
    num: "03",
    phase: "Pre-launch",
    title: "QA & Security",
    body: "Every flow, mobile screen, permission, and automation checked end-to-end.",
    deliverables: ["Mobile & web QA", "Role permissions", "Speed & edge checks"],
    icon: ShieldCheck,
  },
  {
    num: "04",
    phase: "Launch day",
    title: "Ship & Own",
    body: "Deployed to your cloud with 100% source code ownership and walkthrough.",
    deliverables: ["Live deployment", "100% code yours", "Team onboarding"],
    icon: Rocket,
  },
]

export function ButterBlueprint() {
  const trackRef = useRef<HTMLElement>(null)
  const railFillRef = useRef<HTMLDivElement>(null)
  const lastIdxRef = useRef(0)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) {
      if (railFillRef.current) railFillRef.current.style.transform = "scaleX(1)"
      return
    }

    let rafId = 0

    const update = () => {
      const el = trackRef.current
      if (!el || window.innerWidth < 1024) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable))

      // Smooth progress line directly on DOM (zero React re-renders per frame).
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleX(${raw.toFixed(4)})`
      }

      // Only trigger React state update when the active card index actually changes.
      const idx = Math.min(steps.length - 1, Math.floor(raw * steps.length))
      if (idx !== lastIdxRef.current) {
        lastIdxRef.current = idx
        setActiveIdx(idx)
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const handleSelect = (idx: number) => {
    lastIdxRef.current = idx
    setActiveIdx(idx)

    const el = trackRef.current
    if (!el || window.innerWidth < 1024) return
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    const targetY =
      window.scrollY +
      el.getBoundingClientRect().top +
      ((idx + 0.25) / steps.length) * scrollable
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  return (
    <section
      id="blueprint"
      ref={trackRef}
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 lg:min-h-[240vh] lg:py-0"
    >
      <div className="mx-auto max-w-[1280px] lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[620px]">
            <p className="font-mono text-[12px] text-[#666666]">How we ship</p>
            <h2 className="mt-2 text-[clamp(30px,3.8vw,48px)] leading-[1.05] font-medium tracking-[-0.038em] text-[#141414]">
              From idea to launch in weeks, not quarters.
            </h2>
          </div>
          <p className="max-w-[300px] text-[14px] leading-[1.55] text-[#666666]">
            Four clear steps. Fixed price upfront. Zero surprise retainers.
          </p>
        </div>

        {/* Connected horizontal step rail with smooth scroll-filled dark line (desktop) */}
        <div
          aria-hidden="true"
          className="relative mb-5 hidden grid-cols-4 items-center gap-4 lg:grid"
        >
          <div className="absolute right-[12.5%] left-[12.5%] top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-black/10">
            <div
              ref={railFillRef}
              className="h-full w-full origin-left rounded-full bg-[#141414] will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          {steps.map((step, idx) => {
            const isActive = idx === activeIdx
            const isDone = idx < activeIdx
            return (
              <div key={step.num} className="relative z-10 flex justify-center">
                <span
                  className={cn(
                    "inline-flex h-7 items-center rounded-full border px-3 font-mono text-[11px] font-medium transition-colors duration-400",
                    isActive
                      ? "border-[#141414] bg-[#141414] text-white"
                      : isDone
                        ? "border-[#141414]/40 bg-[#f7f7f7] text-[#141414]"
                        : "border-black/12 bg-[#f7f7f7] text-[#737373]"
                  )}
                >
                  {step.num} · {step.phase}
                </span>
              </div>
            )
          })}
        </div>

        {/* All 4 cards visible side-by-side with single gliding black highlight */}
        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Single GPU-composited gliding black background card (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 hidden rounded-[26px] bg-[#141414] shadow-[0_28px_60px_-24px_rgb(0_0_0/0.45)] will-change-transform lg:block"
            style={{
              width: "calc((100% - 48px) / 4)",
              transform: `translate3d(calc(${activeIdx * 100}% + ${activeIdx * 16}px), 0, 0)`,
              transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />

          {steps.map((step, idx) => {
            const Icon = step.icon
            const isActive = idx === activeIdx
            const isLast = idx === steps.length - 1
            return (
              <article
                key={step.num}
                onClick={() => handleSelect(idx)}
                className={cn(
                  "group relative z-10 flex cursor-pointer flex-col justify-between rounded-[26px] border p-6 transition-colors duration-400",
                  isActive
                    ? "border-[#141414] bg-[#141414] text-white lg:border-transparent lg:bg-transparent"
                    : "border-black/10 bg-white text-[#141414] hover:border-black/20 lg:border-black/8 lg:bg-white/95"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-2xl transition-colors duration-400",
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-[#f3f3f3] text-[#141414]"
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-mono text-[10px] lg:hidden",
                        isActive
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-[#f2f2f2] text-[#525252]"
                      )}
                    >
                      {step.num} · {step.phase}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[20px] leading-[1.2] font-medium tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-[14px] leading-[1.55] transition-colors duration-400",
                      isActive ? "text-white/75" : "text-[#666666]"
                    )}
                  >
                    {step.body}
                  </p>
                </div>

                <div
                  className={cn(
                    "mt-7 border-t pt-4 transition-colors duration-400",
                    isActive ? "border-white/15" : "border-black/8"
                  )}
                >
                  <ul className="space-y-2">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[13px] font-medium"
                      >
                        <Check
                          className={cn(
                            "size-3.5 shrink-0 transition-colors duration-400",
                            isActive ? "text-emerald-300" : "text-[#141414]"
                          )}
                          strokeWidth={2.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {isLast && (
                    <a
                      href="#contact"
                      onClick={(e) => e.stopPropagation()}
                      className={cn(
                        "mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-[13px] font-medium transition-colors duration-400",
                        isActive
                          ? "bg-white text-[#111111] hover:bg-[#e5e5e5]"
                          : "bg-[#141414] text-white hover:bg-[#262626]"
                      )}
                    >
                      Start your project
                      <ArrowRight className="size-3.5" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
