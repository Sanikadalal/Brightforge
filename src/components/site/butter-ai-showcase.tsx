"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Bot, Cpu, FileText, MessageSquareCode } from "lucide-react"
import { cn } from "@/lib/utils"
import { Tilt3D } from "./tilt-3d"

const aiSolutions = [
  {
    id: "agents",
    icon: Bot,
    title: "Autonomous AI Agents",
    desc: "Agents that qualify enquiries, read incoming emails, update your CRM, and trigger follow-ups without manual clicking.",
    tag: "Operations & Sales",
  },
  {
    id: "chatbots",
    icon: MessageSquareCode,
    title: "24/7 WhatsApp & Web Chatbots",
    desc: "Instant replies trained on your pricing, services, and FAQs. Captures lead details and hands off to your team when ready.",
    tag: "Lead Capture",
  },
  {
    id: "docs",
    icon: FileText,
    title: "Document Intelligence",
    desc: "Extract fields from invoices, KYC files, bank statements, and PDFs straight into structured tables and client folders.",
    tag: "CA & Finance",
  },
  {
    id: "copilots",
    icon: Cpu,
    title: "Custom Internal AI Copilots",
    desc: "Private search and drafting assistants grounded in your company’s own SOPs, contracts, and past projects.",
    tag: "Private Data",
  },
] as const

export function ButterAiShowcase() {
  const [active, setActive] = useState<(typeof aiSolutions)[number]["id"]>("agents")

  return (
    <section id="ai" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="panel-dark mx-auto max-w-[1280px] overflow-hidden rounded-[32px] border border-white/10 p-6 sm:p-10 lg:p-12">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="font-mono text-[12px] text-white/50">
              3D neural showcase
            </p>
            <h2 className="mt-2 text-[clamp(34px,4.6vw,62px)] leading-[1.01] font-medium tracking-[-0.04em] text-white">
              We build AI software for real business work.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#111111] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e5e5e5]"
          >
            Build your AI tool
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
          {/* Interactive 3D tilt visual */}
          <Tilt3D
            intensity={6}
            className="relative aspect-[16/9] overflow-hidden rounded-[24px] border border-white/12 bg-[#0d0d0d] shadow-[0_32px_80px_-24px_rgb(0_0_0/0.8)]"
          >
            <Image
              src="/images/ai-core-3d.jpg"
              alt="3D translucent glass sphere enclosing a precision chrome neural lattice"
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] text-white/60">
                  Selected capability
                </p>
                <p className="text-[14px] font-medium text-white">
                  {aiSolutions.find((s) => s.id === active)?.title}
                </p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 font-mono text-[11px] text-emerald-300">
                Production-ready
              </span>
            </div>
          </Tilt3D>

          {/* Selectable capability list */}
          <div className="space-y-3">
            {aiSolutions.map((item) => {
              const Icon = item.icon
              const isSelected = active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "w-full rounded-2xl border p-4 text-left transition-colors sm:p-5",
                    isSelected
                      ? "border-white/30 bg-white/10 text-white"
                      : "border-white/8 bg-[#161616] text-white/75 hover:border-white/18 hover:bg-[#1c1c1c]"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-xl",
                          isSelected
                            ? "bg-white text-[#111111]"
                            : "bg-white/10 text-white"
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="text-[17px] font-medium tracking-[-0.015em] text-white">
                        {item.title}
                      </span>
                    </div>
                    <span className="hidden rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/60 sm:inline-flex">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.5] text-white/65">
                    {item.desc}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
