"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Bot, Check, Globe, Layers } from "lucide-react"
import { cn } from "@/lib/utils"

const cards = [
  {
    id: "crm",
    num: "01",
    tag: "Pipeline engine",
    title: "Custom CRMs & Internal Tools",
    summary:
      "Replace scattered spreadsheets and bloated software with one sharp system shaped around how your team actually sells and operates.",
    points: [
      "Stages, fields, and reminders matched to your workflow",
      "WhatsApp leads captured straight into the pipeline",
      "Owner dashboard with zero per-seat surprises",
    ],
    icon: Layers,
    image: "/images/feature-mono-system.jpg",
    surface: "bg-white text-[#141414] border-black/10",
    muted: "text-[#5c5c5c]",
    chip: "bg-[#f2f2f2] text-[#141414]",
    checkBg: "bg-[#141414] text-white",
    overlay: "from-white via-white/92 to-white/75",
    imageOpacity: "opacity-22",
  },
  {
    id: "web",
    num: "02",
    tag: "Conversion surface",
    title: "Websites & Mobile Apps",
    summary:
      "High-craft, fast-loading websites and focused mobile apps designed to convert visitors into real enquiries in a single tap.",
    points: [
      "Designed phone-first for speed and clarity",
      "One-tap WhatsApp, call, and booking flows",
      "Clean structure built to rank and scale",
    ],
    icon: Globe,
    image: "/images/spotlight-dark-ui.jpg",
    surface: "bg-[#15181c] text-white border-white/12",
    muted: "text-white/72",
    chip: "bg-white/12 text-white",
    checkBg: "bg-white text-[#111111]",
    overlay: "from-[#15181c] via-[#15181c]/82 to-[#15181c]/45",
    imageOpacity: "opacity-45",
  },
  {
    id: "ai",
    num: "03",
    tag: "Automation runtime",
    title: "Automation & AI Assistants",
    summary:
      "Eliminate daily copy-pasting, manual reminders, and slow replies with bespoke automations and 24/7 AI chatbots trained on your business.",
    points: [
      "Instant replies on WhatsApp and web chat",
      "Automatic follow-ups, PDFs, and weekly owner reports",
      "Seamless handoff to your team when it counts",
    ],
    icon: Bot,
    image: "/images/feature-mono-automation.jpg",
    surface: "bg-[#111111] text-white border-emerald-400/20",
    muted: "text-white/72",
    chip: "bg-emerald-400/15 text-emerald-300",
    checkBg: "bg-emerald-400 text-[#111111]",
    overlay: "from-[#111111] via-[#111111]/82 to-[#111111]/45",
    imageOpacity: "opacity-38",
  },
] as const

export function ButterThreeWays() {
  const trackRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    let rafId = 0

    const update = () => {
      const el = trackRef.current
      if (!el || window.innerWidth < 1024) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) return

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable))
      const idx = Math.min(cards.length - 1, Math.floor(raw * cards.length))
      setActiveIndex(idx)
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
    setActiveIndex(idx)
    const el = trackRef.current
    if (!el || window.innerWidth < 1024) return
    const scrollable = el.offsetHeight - window.innerHeight
    if (scrollable <= 0) return
    const targetY =
      window.scrollY +
      el.getBoundingClientRect().top +
      ((idx + 0.25) / cards.length) * scrollable
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  return (
    <section
      id="ways"
      ref={trackRef}
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 lg:min-h-[250vh] lg:py-0"
    >
      <div className="mx-auto max-w-[1280px] lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          {/* Left: Clean header + clickable card index */}
          <div>
            <p className="font-mono text-[12px] text-[#666666]">What we build</p>
            <h2 className="mt-2 text-[clamp(32px,4.2vw,54px)] leading-[1.03] font-medium tracking-[-0.04em] text-[#141414]">
              Three ways to build with Brightforge.
            </h2>
            <p className="mt-4 max-w-[400px] text-[16px] leading-[1.55] text-[#666666]">
              Scroll or click a card to open each capability one by one.
            </p>

            {/* Minimal vertical selector pills */}
            <div className="mt-8 flex flex-col gap-2">
              {cards.map((card, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "bg-[#141414] text-white shadow-[0_14px_30px_-16px_rgb(0_0_0/0.4)]"
                        : "bg-transparent text-[#525252] hover:bg-black/[0.04] hover:text-[#141414]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-[11px]",
                          isActive ? "text-white/60" : "text-[#888888]"
                        )}
                      >
                        {card.num}
                      </span>
                      <span className="text-[16px] font-medium tracking-[-0.015em]">
                        {card.title}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "size-4 transition-transform duration-300",
                        isActive ? "translate-x-0.5 -translate-y-0.5" : "opacity-40"
                      )}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Interactive 3D Card Deck that opens one by one */}
          <div
            className="relative h-[440px] w-full sm:h-[460px]"
            style={{ perspective: "1400px" }}
          >
            {cards.map((card, idx) => {
              const Icon = card.icon
              const offset = idx - activeIndex

              // Cards behind stack neatly lower & smaller; passed cards lift away smoothly.
              const isPast = offset < 0
              const isCurrent = offset === 0
              const translateY = isPast
                ? -46
                : offset * 28
              const translateZ = isPast
                ? -60
                : -offset * 48
              const rotateX = isPast ? 8 : offset * -3
              const scale = isPast ? 0.94 : 1 - offset * 0.045
              const opacity = isPast ? 0 : isCurrent ? 1 : Math.max(0.5, 1 - offset * 0.24)
              const zIndex = cards.length - Math.abs(offset)

              return (
                <div
                  key={card.id}
                  onClick={() => handleSelect(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      handleSelect(idx)
                    }
                  }}
                  aria-label={`Open ${card.title}`}
                  className={cn(
                    "absolute inset-0 cursor-pointer overflow-hidden rounded-[32px] border p-7 shadow-[0_36px_80px_-28px_rgb(0_0_0/0.32)] will-change-transform sm:p-10",
                    card.surface
                  )}
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(0, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                    transformOrigin: "center top",
                    transition:
                      "transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className={cn("object-cover", card.imageOpacity)}
                  />
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-t",
                      card.overlay
                    )}
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] backdrop-blur-sm",
                          card.chip
                        )}
                      >
                        <Icon className="size-3.5" />
                        {card.num} · {card.tag}
                      </span>
                      <span className={cn("font-mono text-[11px]", card.muted)}>
                        {isCurrent ? "Active" : "Click to open"}
                      </span>
                    </div>

                    <div className="max-w-[540px]">
                      <h3 className="text-[clamp(26px,2.8vw,38px)] leading-[1.08] font-medium tracking-[-0.03em]">
                        {card.title}
                      </h3>
                      <p className={cn("mt-3 text-[15px] leading-[1.55] sm:text-[16px]", card.muted)}>
                        {card.summary}
                      </p>
                      <ul className="mt-6 space-y-2.5">
                        {card.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-3 text-[14px] font-medium sm:text-[15px]"
                          >
                            <span
                              className={cn(
                                "grid size-5 shrink-0 place-items-center rounded-full",
                                card.checkBg
                              )}
                            >
                              <Check className="size-3" strokeWidth={2.5} />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
