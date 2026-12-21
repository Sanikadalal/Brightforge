"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqItems = [
  {
    q: "How much will it cost?",
    a: "Every project gets a fixed price in writing after a short scoping call. You know the exact cost and timeline before we write any code.",
  },
  {
    q: "How long does it take to build?",
    a: "Focused websites and automations typically ship in 2–3 weeks. Custom CRMs, portals, and AI tools usually take 4–8 weeks with a working demo every week.",
  },
  {
    q: "Who owns the source code?",
    a: "You own 100% of the code, database, and accounts from handover. Zero lock-in, zero hidden per-seat licensing.",
  },
  {
    q: "Where is our data kept?",
    a: "Your data lives inside your own cloud accounts and database—we never store or resell client data on shared servers.",
  },
  {
    q: "Can you improve or automate our existing software?",
    a: "Yes. We routinely connect WhatsApp, AI assistants, reports, and missing features directly into tools teams already use.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work directly with businesses across India, the UAE, and remote teams worldwide.",
  },
]

export function ButterFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="font-mono text-[12px] text-[#666666]">FAQ</p>
            <h2 className="mt-2 text-[clamp(30px,3.6vw,44px)] leading-[1.06] font-medium tracking-[-0.035em] text-[#141414]">
              Straight answers before you reach out.
            </h2>
          </div>

          <div className="divide-y divide-black/10 rounded-[28px] border border-black/10 bg-white px-6 sm:px-8">
            {faqItems.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[17px] font-medium tracking-[-0.015em] text-[#141414]">
                      {item.q}
                    </span>
                    <Plus
                      className={cn(
                        "size-4 shrink-0 text-[#525252] transition-transform duration-200",
                        isOpen && "rotate-45 text-[#141414]"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.6] text-[#595959]">
                      {item.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
