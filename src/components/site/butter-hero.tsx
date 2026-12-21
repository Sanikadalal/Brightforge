"use client"

import Image from "next/image"
import { ArrowUpRight, Bot, Layers, Sparkles, Zap } from "lucide-react"
import { defaultWhatsappLink } from "@/lib/site"
import { HeroWebGLShader } from "./hero-webgl-shader"

export function ButterHero() {
  return (
    <section className="relative -mt-[64px] overflow-hidden px-4 pt-[132px] pb-20 sm:px-6 sm:pt-[156px] sm:pb-24">
      {/* Crisp interactive architectural grid with live data pulses */}
      <HeroWebGLShader />

      <div className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center text-center">
        {/* Live agency trigger pill */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/90 px-4 py-1.5 font-mono text-[11px] text-[#404040] shadow-[0_2px_12px_rgb(0_0_0/0.04)] backdrop-blur-md">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span>We automate your work &amp; build AI software</span>
        </div>

        {/* Monumental headline with centered inline media & icon chips */}
        <h1 className="max-w-[1060px] text-[clamp(40px,7vw,92px)] leading-[1.02] font-medium tracking-[-0.045em] text-[#141414]">
          <span className="hero-word" style={{ ["--w" as string]: 0 }}>
            Custom
          </span>{" "}
          <span
            aria-hidden="true"
            className="hero-chip relative -top-[0.06em] h-[0.76em] w-[1.18em] rounded-[0.22em] bg-[#141414] align-middle text-white shadow-[0_10px_24px_rgb(0_0_0/0.14)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-3 hover:scale-105"
            style={{ ["--w" as string]: 1 }}
          >
            <Layers className="size-[0.44em]" strokeWidth={2} />
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 2 }}>
            software,
          </span>
          <br className="hidden sm:block" />{" "}
          <span className="hero-word" style={{ ["--w" as string]: 3 }}>
            AI
          </span>{" "}
          <span
            aria-hidden="true"
            className="hero-chip relative -top-[0.06em] h-[0.76em] w-[1.24em] overflow-hidden rounded-[0.22em] border border-white/60 bg-[#0d1016] align-middle shadow-[0_10px_24px_rgb(0_0_0/0.14)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-2 hover:scale-105"
            style={{ ["--w" as string]: 4 }}
          >
            <Image
              src="/images/ai-core-3d.jpg"
              alt=""
              fill
              priority
              sizes="120px"
              className="scale-150 object-cover object-center"
            />
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 5 }}>
            agents
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 6 }}>
            &amp;
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 7 }}>
            automation
          </span>
          <br className="hidden sm:block" />{" "}
          <span className="hero-word" style={{ ["--w" as string]: 8 }}>
            that
          </span>{" "}
          <span
            aria-hidden="true"
            className="hero-chip relative -top-[0.06em] h-[0.76em] w-[1.12em] rounded-[0.22em] border border-black/10 bg-white/85 align-middle text-[#141414] shadow-[0_6px_18px_rgb(0_0_0/0.06)] backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-2 hover:scale-105"
            style={{ ["--w" as string]: 9 }}
          >
            <Zap className="size-[0.44em]" strokeWidth={2} />
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 10 }}>
            run
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 11 }}>
            your
          </span>{" "}
          <span className="hero-word" style={{ ["--w" as string]: 12 }}>
            business.
          </span>
        </h1>

        <p className="mt-8 max-w-[620px] text-[clamp(16px,1.45vw,19px)] leading-[1.58] font-normal text-[#595959]">
          We design and engineer custom CRMs, high-converting landing websites,
          internal software, and AI automations for teams in India, the UAE, and
          beyond.
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141414] px-6 text-[15px] font-medium text-white shadow-[0_8px_24px_rgb(0_0_0/0.14)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#262626]"
          >
            <Sparkles className="size-4" />
            Get a fixed quote
          </a>
          <a
            href={defaultWhatsappLink}
            target="_blank"
            rel="noopener"
            className="inline-flex h-12 items-center gap-1.5 rounded-full border border-black/12 bg-white px-6 text-[15px] font-medium text-[#141414] transition-colors hover:bg-[#efefef]"
          >
            Talk on WhatsApp
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        {/* Live animated 2D automation trigger pill */}
        <div className="relative mt-10 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 overflow-hidden rounded-full border border-black/10 bg-white/85 px-5 py-2.5 font-mono text-[11px] text-[#525252] shadow-[0_8px_24px_-12px_rgb(0_0_0/0.08)] backdrop-blur-md">
          <span
            aria-hidden="true"
            className="hero-flow-sheen pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent"
          />
          <span className="relative inline-flex items-center gap-1.5 text-[#141414]">
            <Bot className="size-3.5" />
            WhatsApp enquiry
          </span>
          <span aria-hidden="true" className="relative text-[#a3a3a3]">→</span>
          <span className="relative">AI qualifies lead</span>
          <span aria-hidden="true" className="relative text-[#a3a3a3]">→</span>
          <span className="relative">CRM updated</span>
          <span aria-hidden="true" className="relative text-[#a3a3a3]">→</span>
          <span className="relative inline-flex items-center gap-1.5 font-medium text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Follow-up sent
          </span>
        </div>
      </div>
    </section>
  )
}
