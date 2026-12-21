"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const INTERVAL = 3200

/**
 * The six verbs of what Brightforge does, set large. One is lit at a time and
 * its matching card below gets the hover lift; clicking one jumps to its card.
 * Cycling pauses while hovered, off screen, or when the user prefers no motion.
 */
export function ServiceVerbs({
  items,
}: {
  items: { label: string; title: string }[]
}) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const still =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !visible || still) return
    const t = setTimeout(
      () => setActive((a) => (a + 1) % items.length),
      INTERVAL
    )
    return () => clearTimeout(t)
  }, [active, paused, visible, still, items.length])

  // Spotlight the matching card in the grid below.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".svc-item").forEach((li, i) => {
      if (i === active) li.dataset.spot = ""
      else delete li.dataset.spot
    })
    return () =>
      document
        .querySelectorAll<HTMLElement>(".svc-item")
        .forEach((li) => delete li.dataset.spot)
  }, [active])

  return (
    <div
      ref={root}
      className="mt-[clamp(22px,2.72cqw,42px)] flex w-full flex-col items-center gap-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul className="flex flex-wrap justify-center gap-x-[clamp(18px,2.6cqw,40px)] gap-y-1">
        {items.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              aria-label={`${s.label}: ${s.title}`}
              aria-pressed={i === active}
              onClick={() => {
                setActive(i)
                document
                  .getElementById(`svc-${i}`)
                  ?.scrollIntoView({ block: "center", behavior: "smooth" })
              }}
              className={cn(
                "relative min-h-11 py-1 text-[clamp(23px,2.89cqw,44px)] leading-[1.05] font-[320] tracking-[-0.045em] transition-colors duration-500",
                i === active
                  ? "text-foreground"
                  : "text-foreground/25 hover:text-foreground/60"
              )}
            >
              {s.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-primary"
                style={{
                  transform: i === active ? undefined : "scaleX(0)",
                  animation:
                    i === active && !paused && !still
                      ? `verb-fill ${INTERVAL}ms linear both`
                      : undefined,
                }}
              />
            </button>
          </li>
        ))}
      </ul>
      <p
        key={active}
        className="animate-soft min-h-[1.5em] text-[clamp(17px,1.47cqw,21px)] text-muted-foreground"
      >
        {items[active].title}
      </p>
    </div>
  )
}
