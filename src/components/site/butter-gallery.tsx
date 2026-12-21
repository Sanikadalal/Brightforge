"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { industries } from "@/lib/site-data"
import { useEnquiry } from "./enquiry"
import { cn } from "@/lib/utils"

const filterCategories = [
  { id: "all", label: "All industries" },
  { id: "crm", label: "CRMs & pipelines" },
  { id: "web", label: "Websites & orders" },
  { id: "ops", label: "Operations & docs" },
] as const

type CategoryId = (typeof filterCategories)[number]["id"]

const industryMeta: Record<
  string,
  { category: Exclude<CategoryId, "all">; tag: string; accent: string }
> = {
  "Real estate": {
    category: "crm",
    tag: "Enquiries + Site visits",
    accent: "from-[#1e293b] to-[#0f172a]",
  },
  "Loans and calling teams": {
    category: "crm",
    tag: "Call lists + Follow-ups",
    accent: "from-[#1f2937] to-[#111827]",
  },
  "CA and accounting firms": {
    category: "ops",
    tag: "Filings + Client folders",
    accent: "from-[#1c1917] to-[#0c0a09]",
  },
  "Shops and showrooms": {
    category: "web",
    tag: "Catalogue + WhatsApp orders",
    accent: "from-[#172554] to-[#0f172a]",
  },
  Clinics: {
    category: "ops",
    tag: "Bookings + Reminders",
    accent: "from-[#142a26] to-[#0d1715]",
  },
  "Schools and coaching": {
    category: "crm",
    tag: "Admissions + Fee tracking",
    accent: "from-[#27272a] to-[#18181b]",
  },
  "Builders and interior studios": {
    category: "web",
    tag: "Portfolio + Lead capture",
    accent: "from-[#1e1b2e] to-[#11101a]",
  },
  "Something else?": {
    category: "ops",
    tag: "Custom build",
    accent: "from-[#141414] to-[#262626]",
  },
}

export function ButterGallery() {
  const [filter, setFilter] = useState<CategoryId>("all")
  const { setBusiness } = useEnquiry()

  const visible =
    filter === "all"
      ? industries
      : industries.filter((ind) => industryMeta[ind.name]?.category === filter)

  const handlePick = (option: string) => {
    setBusiness(option)
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="gallery" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[600px]">
            <h2 className="text-[clamp(32px,4.2vw,56px)] leading-[1.03] font-medium tracking-[-0.04em] text-[#141414]">
              Templates built for real teams.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.55] text-[#666666]">
              Pick your industry to pre-fill a quick project brief and get a
              fixed quote on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={cn(
                  "h-10 rounded-full px-4 text-[14px] font-medium transition-colors",
                  filter === cat.id
                    ? "bg-[#141414] text-white"
                    : "border border-black/10 bg-white text-[#525252] hover:bg-[#efefef] hover:text-[#141414]"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((ind) => {
            const meta = industryMeta[ind.name] ?? {
              category: "ops",
              tag: "Custom workflow",
              accent: "from-[#141414] to-[#262626]",
            }
            return (
              <button
                key={ind.name}
                type="button"
                onClick={() => handlePick(ind.option)}
                className="butter-card-hover group flex flex-col justify-between overflow-hidden rounded-[24px] border border-black/8 bg-white p-2 text-left"
              >
                <div
                  className={cn(
                    "relative flex h-36 flex-col justify-between rounded-[18px] bg-gradient-to-br p-4 text-white",
                    meta.accent
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/85">
                      {meta.tag}
                    </span>
                    <ArrowUpRight className="size-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                  <div className="flex items-end gap-1.5">
                    <span className="h-2 w-10 rounded-full bg-white/40" />
                    <span className="h-2 w-6 rounded-full bg-white/25" />
                    <span className="h-2 w-14 rounded-full bg-white/60" />
                  </div>
                </div>
                <div className="p-3.5">
                  <p className="text-[17px] font-medium tracking-[-0.02em] text-[#141414]">
                    {ind.name}
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.45] text-[#666666]">
                    {ind.note}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
