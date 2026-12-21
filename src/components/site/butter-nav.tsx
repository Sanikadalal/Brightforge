"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { site } from "@/lib/site"

const navLinks = [
  { href: "#timeline", label: "Demo" },
  { href: "#ways", label: "Services" },
  { href: "#blueprint", label: "Process" },
  { href: "#faq", label: "FAQ" },
]

export function ButterNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
        {/* Left brand pill */}
        <Link
          href="#top"
          className="inline-flex h-11 items-center gap-2.5 rounded-full border border-black/8 bg-white/90 px-4 text-[15px] font-semibold tracking-[-0.02em] text-[#141414] shadow-[0_2px_12px_rgb(0_0_0/0.04)] backdrop-blur-md transition-colors hover:bg-white"
        >
          <span
            aria-hidden="true"
            className="grid size-5 place-items-center rounded-full bg-[#141414] text-[11px] font-bold text-white"
          >
            B
          </span>
          <span>{site.name}</span>
        </Link>

        {/* Center floating pill nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-black/8 bg-white/85 p-1 shadow-[0_2px_16px_rgb(0_0_0/0.04)] backdrop-blur-md md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-9 items-center rounded-full px-4 text-[14px] font-medium text-[#525252] transition-colors hover:bg-[#f0f0f0] hover:text-[#141414]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-full bg-[#141414] px-5 text-[14px] font-medium text-white shadow-[0_4px_14px_rgb(0_0_0/0.12)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#262626] sm:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex size-11 items-center justify-center rounded-full border border-black/8 bg-white/90 text-[#141414] shadow-[0_2px_12px_rgb(0_0_0/0.04)] backdrop-blur-md md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {open && (
        <div className="mx-auto mt-2 max-w-[1280px] rounded-3xl border border-black/8 bg-white/95 p-3 shadow-[0_16px_40px_rgb(0_0_0/0.08)] backdrop-blur-md md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center rounded-2xl px-4 text-[16px] font-medium text-[#141414] hover:bg-[#f2f2f2]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex h-12 items-center justify-center rounded-full bg-[#141414] text-[15px] font-medium text-white"
            >
              Start a project
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
