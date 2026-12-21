"use client"

import { useState } from "react"
import { ArrowUpRight, Calculator } from "lucide-react"
import { whatsappLink } from "@/lib/site"

export function ButterRoiCalc() {
  const [teamSize, setTeamSize] = useState(6)
  const [manualHours, setManualHours] = useState(8)
  const [leadsPerWeek, setLeadsPerWeek] = useState(120)

  const automatedRate = 0.7
  const hoursSavedPerMonth = Math.round(teamSize * manualHours * 4 * automatedRate)
  const daysSavedPerYear = Math.round((hoursSavedPerMonth * 12) / 8)
  const instantReplies = Math.round(leadsPerWeek * 4 * 0.92)

  const ctaMessage = [
    "Hi Brightforge, I checked the Automation ROI calculator:",
    `Team size: ${teamSize} people`,
    `Manual hours/person/week: ${manualHours} hrs`,
    `Weekly enquiries: ${leadsPerWeek}`,
    `Estimated savings: ~${hoursSavedPerMonth} hrs/month`,
    "Let's discuss automating our workflow.",
  ].join("\n")

  return (
    <section id="roi" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="panel-dark mx-auto max-w-[1280px] overflow-hidden rounded-[32px] border border-white/10 p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 font-mono text-[11px] text-white/80">
              <Calculator className="size-3.5" />
              Interactive ROI estimator
            </div>
            <h2 className="mt-4 text-[clamp(30px,4vw,52px)] leading-[1.04] font-medium tracking-[-0.04em] text-white">
              How many hours can automation give back?
            </h2>
            <p className="mt-3 max-w-[480px] text-[16px] leading-[1.55] text-white/65">
              Drag the sliders to estimate what custom software and AI workflows
              could save your team every month.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between text-[14px]">
                  <span className="text-white/80">Team members doing manual work</span>
                  <span className="font-mono font-medium text-white">
                    {teamSize} people
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-[14px]">
                  <span className="text-white/80">
                    Manual hours per person / week (copying, follow-ups, reports)
                  </span>
                  <span className="font-mono font-medium text-white">
                    {manualHours} hrs
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={25}
                  value={manualHours}
                  onChange={(e) => setManualHours(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-[14px]">
                  <span className="text-white/80">Incoming enquiries / week</span>
                  <span className="font-mono font-medium text-white">
                    {leadsPerWeek} leads
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={1000}
                  step={10}
                  value={leadsPerWeek}
                  onChange={(e) => setLeadsPerWeek(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/12 bg-[#171717] p-6 sm:p-8">
            <p className="font-mono text-[11px] text-white/45">
              Estimated impact (70% repeat work automated)
            </p>
            <p className="mt-3 text-[clamp(44px,5.5vw,72px)] leading-none font-medium tracking-[-0.05em] text-white">
              {hoursSavedPerMonth.toLocaleString()}
              <span className="ml-2 text-[22px] font-normal tracking-normal text-white/60">
                hrs / mo
              </span>
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
              <div className="rounded-2xl border border-white/8 bg-[#121212] p-4">
                <p className="font-mono text-[11px] text-white/45">
                  Workdays saved / yr
                </p>
                <p className="mt-1.5 text-[24px] font-medium text-emerald-300">
                  {daysSavedPerYear} days
                </p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-[#121212] p-4">
                <p className="font-mono text-[11px] text-white/45">
                  Instant AI replies / mo
                </p>
                <p className="mt-1.5 text-[24px] font-medium text-[#93c5fd]">
                  {instantReplies.toLocaleString()}
                </p>
              </div>
            </div>

            <a
              href={whatsappLink(ctaMessage)}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#111111] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#e5e5e5]"
            >
              Send this estimate on WhatsApp
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
