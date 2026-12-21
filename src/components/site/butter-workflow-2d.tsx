"use client"

import { useState } from "react"
import Image from "next/image"
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Tilt3D } from "./tilt-3d"

export function ButterWorkflow2D() {
  const [mode, setMode] = useState<"auto" | "manual">("auto")

  return (
    <section id="workflow" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1280px]">
        {/* Section header + toggle */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="font-mono text-[12px] text-[#666666]">
              2D workflow architecture
            </p>
            <h2 className="mt-2 text-[clamp(34px,4.6vw,60px)] leading-[1.02] font-medium tracking-[-0.04em] text-[#141414]">
              We automate your work.
            </h2>
            <p className="mt-4 max-w-[560px] text-[17px] leading-[1.55] text-[#5c5c5c]">
              Compare a manual week stuck in WhatsApp chats and Excel sheets
              against an autonomous pipeline connected by Brightforge.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Workflow comparison"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-black/10 bg-white p-1.5 shadow-[0_2px_12px_rgb(0_0_0/0.04)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "manual"}
              onClick={() => setMode("manual")}
              className={cn(
                "h-10 rounded-full px-5 text-[14px] font-medium transition-colors",
                mode === "manual"
                  ? "bg-[#141414] text-white"
                  : "text-[#666666] hover:text-[#141414]"
              )}
            >
              Manual chaos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "auto"}
              onClick={() => setMode("auto")}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors",
                mode === "auto"
                  ? "bg-[#141414] text-white"
                  : "text-[#666666] hover:text-[#141414]"
              )}
            >
              <Zap className="size-3.5" />
              Automated flow
            </button>
          </div>
        </div>

        {/* Main interactive 2D node diagram card */}
        <div className="overflow-hidden rounded-[32px] border border-black/10 bg-white p-5 shadow-[0_24px_60px_-32px_rgb(0_0_0/0.12)] sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
            {/* Column 1: Incoming triggers */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] text-[#737373]">
                1. Every enquiry arrives
              </p>
              {[
                { icon: MessageCircle, label: "WhatsApp chats", sub: "Leads, PDFs, voice notes" },
                { icon: Globe, label: "Website forms", sub: "Landing pages & ads" },
                { icon: Phone, label: "Calls & email", sub: "Missed calls & replies" },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-black/8 bg-[#f7f7f7] p-3.5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-[#141414] shadow-sm">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium text-[#141414]">
                        {item.label}
                      </p>
                      <p className="truncate text-[12px] text-[#666666]">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Animated 2D SVG connector 1 */}
            <div className="hidden w-16 lg:block">
              <svg
                viewBox="0 0 80 180"
                fill="none"
                aria-hidden="true"
                className="h-44 w-full"
              >
                <path
                  d="M0 30 C 40 30, 40 90, 80 90"
                  stroke={mode === "auto" ? "#2e5bff" : "#d4d4d4"}
                  strokeWidth="2"
                  strokeDasharray={mode === "auto" ? "6 6" : "3 5"}
                  className={mode === "auto" ? "svg-flow" : ""}
                />
                <path
                  d="M0 90 L 80 90"
                  stroke={mode === "auto" ? "#199e70" : "#d4d4d4"}
                  strokeWidth="2"
                  strokeDasharray={mode === "auto" ? "6 6" : "3 5"}
                  className={mode === "auto" ? "svg-flow" : ""}
                />
                <path
                  d="M0 150 C 40 150, 40 90, 80 90"
                  stroke={mode === "auto" ? "#2e5bff" : "#d4d4d4"}
                  strokeWidth="2"
                  strokeDasharray={mode === "auto" ? "6 6" : "3 5"}
                  className={mode === "auto" ? "svg-flow" : ""}
                />
              </svg>
            </div>

            {/* Column 2: Center engine (Manual vs AI Automation) */}
            <div
              className={cn(
                "relative flex min-h-[220px] flex-col justify-between rounded-[24px] border p-6 transition-colors duration-300",
                mode === "auto"
                  ? "border-[#141414] bg-[#111111] text-white"
                  : "border-amber-300/70 bg-amber-50/70 text-[#141414]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px]",
                    mode === "auto"
                      ? "bg-white/12 text-emerald-300"
                      : "bg-amber-200/70 text-amber-900"
                  )}
                >
                  {mode === "auto" ? (
                    <>
                      <Bot className="size-3.5" />
                      Brightforge AI Engine
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="size-3.5" />
                      Manual Bottleneck
                    </>
                  )}
                </span>
                <Sparkles
                  className={cn(
                    "size-4",
                    mode === "auto" ? "text-white/60" : "text-amber-700/60"
                  )}
                />
              </div>

              <div className="mt-6">
                <h3 className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em]">
                  {mode === "auto"
                    ? "Parses, replies, tags & routes in under 3 seconds."
                    : "Copy-pasting between 4 apps, missed night leads & forgotten follow-ups."}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-[14px] leading-[1.5]",
                    mode === "auto" ? "text-white/70" : "text-amber-900/75"
                  )}
                >
                  {mode === "auto"
                    ? "Zero human data entry. Every file, question, and lead lands cleanly where it belongs."
                    : "Teams lose hours each day updating spreadsheets and checking who replied last."}
                </p>
              </div>
            </div>

            {/* Animated 2D SVG connector 2 */}
            <div className="hidden w-16 lg:block">
              <svg
                viewBox="0 0 80 180"
                fill="none"
                aria-hidden="true"
                className="h-44 w-full"
              >
                <path
                  d="M0 90 C 40 90, 40 30, 80 30"
                  stroke={mode === "auto" ? "#199e70" : "#d4d4d4"}
                  strokeWidth="2"
                  strokeDasharray={mode === "auto" ? "6 6" : "3 5"}
                  className={mode === "auto" ? "svg-flow" : ""}
                />
                <path
                  d="M0 90 L 80 90"
                  stroke={mode === "auto" ? "#f59e0b" : "#d4d4d4"}
                  strokeWidth="2"
                  strokeDasharray={mode === "auto" ? "6 6" : "3 5"}
                  className={mode === "auto" ? "svg-flow" : ""}
                />
                <path
                  d="M0 90 C 40 90, 40 150, 80 150"
                  stroke={mode === "auto" ? "#2e5bff" : "#d4d4d4"}
                  strokeWidth="2"
                  strokeDasharray={mode === "auto" ? "6 6" : "3 5"}
                  className={mode === "auto" ? "svg-flow" : ""}
                />
              </svg>
            </div>

            {/* Column 3: Outcomes */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] text-[#737373]">
                {mode === "auto" ? "3. Handled automatically" : "3. What slips away"}
              </p>
              {(mode === "auto"
                ? [
                    { icon: Database, label: "Updated custom CRM", sub: "Stage + owner assigned" },
                    { icon: Mail, label: "Instant WhatsApp reply", sub: "Trained on your business" },
                    { icon: CheckCircle2, label: "Weekly owner report", sub: "Sent every Monday" },
                  ]
                : [
                    { icon: FileSpreadsheet, label: "3 versions of Excel", sub: "Conflicting lead statuses" },
                    { icon: AlertTriangle, label: "4+ hour reply delay", sub: "Warm leads go cold" },
                    { icon: Phone, label: "Zero owner visibility", sub: "Manual status meetings" },
                  ]
              ).map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-3.5 transition-colors",
                      mode === "auto"
                        ? "border-emerald-200/80 bg-emerald-50/60"
                        : "border-black/8 bg-[#f7f7f7]"
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl",
                        mode === "auto"
                          ? "bg-emerald-600 text-white"
                          : "bg-white text-[#525252]"
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium text-[#141414]">
                        {item.label}
                      </p>
                      <p className="truncate text-[12px] text-[#666666]">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Supporting 3D isometric automation render */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <Tilt3D
            intensity={4}
            className="relative aspect-[16/9] overflow-hidden rounded-[28px] border border-black/8 bg-[#f7f7f7]"
          >
            <Image
              src="/images/automation-pipeline-3d.jpg"
              alt="3D isometric illustration of modular workflow automation pipeline nodes"
              fill
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover"
            />
          </Tilt3D>

          <div className="flex flex-col justify-between rounded-[28px] border border-black/8 bg-white p-6 sm:p-8">
            <div>
              <p className="font-mono text-[11px] text-[#737373]">
                Works with your stack
              </p>
              <h3 className="mt-2 text-[24px] leading-[1.15] font-medium tracking-[-0.025em] text-[#141414]">
                Plug into the tools you already pay for.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-[#666666]">
                We don’t force rip-and-replace migrations. Our automations wire
                directly into your existing inbox, sheets, WhatsApp Business API,
                and databases.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "WhatsApp API",
                "Google Sheets",
                "Slack",
                "Gmail",
                "Stripe",
                "Razorpay",
                "HubSpot",
                "PostgreSQL",
              ].map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-black/8 bg-[#f5f5f5] px-3.5 py-1.5 font-mono text-[11px] text-[#262626]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
