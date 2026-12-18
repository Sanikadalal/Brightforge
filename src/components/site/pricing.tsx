"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { regions, type RegionKey } from "@/lib/site-data"
import { H2, H3, Section } from "./primitives"

const card =
  "flex min-h-[310px] flex-col rounded-[26px] p-[clamp(24px,2.4cqw,34px)] @max-[980px]:min-h-[230px]"
const amount =
  "text-[clamp(42px,4.5cqw,66px)] leading-[1.05] font-[350] tracking-[-0.05em] whitespace-nowrap"

export function Pricing() {
  const [region, setRegion] = useState<RegionKey>("IN")
  const price = regions[region]

  return (
    <Section id="pricing">
      <div className="flex flex-wrap items-center justify-between gap-[22px]">
        <H2>Starting prices</H2>
        <div
          role="group"
          aria-label="Show prices for"
          className="inline-flex gap-1 rounded-full bg-[#dfe7e0] p-[5px]"
        >
          {(Object.keys(regions) as RegionKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === region}
              onClick={() => setRegion(key)}
              className={cn(
                "min-h-[46px] rounded-full px-5 text-[17px] transition-colors duration-[250ms] @max-[700px]:px-[15px] @max-[700px]:text-base",
                key === region && "bg-card font-[550]"
              )}
            >
              {regions[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] gap-4 @max-[980px]:grid-cols-1">
        <div className={cn(card, "bg-tile-sage")}>
          <H3>Website</H3>
          <div className="mt-auto">
            <p className="text-muted-foreground">Starting from</p>
            <p className={amount}>{price.website}</p>
          </div>
        </div>
        <div className={cn(card, "panel-dark")}>
          <H3>Custom CRM</H3>
          <div className="mt-auto">
            <p className="text-muted-foreground">Starting from</p>
            <p className={amount}>{price.crm}</p>
          </div>
        </div>
        <div className={cn(card, "bg-tile-sand")}>
          <H3>Apps, automation or changes to existing software</H3>
          <p className="mt-auto text-[clamp(25px,2.3cqw,32px)] leading-[1.15] tracking-[-0.03em]">
            Quote after a quick look
          </p>
        </div>
      </div>

      <p className="pt-6 text-muted-foreground">
        Final price depends on features, users and integrations. You get it in
        writing before work starts.
      </p>
    </Section>
  )
}
