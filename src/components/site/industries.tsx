"use client"

import { cn } from "@/lib/utils"
import { industries } from "@/lib/site-data"
import { H2, Section } from "./primitives"
import { useEnquiry } from "./enquiry"

export function Industries() {
  const { setBusiness } = useEnquiry()

  return (
    <Section>
      <H2>For all kinds of businesses</H2>
      <div className="mt-[clamp(32px,3.6cqw,52px)] grid grid-cols-4 gap-4 @max-[980px]:grid-cols-2 @max-[700px]:grid-cols-1">
        {industries.map((i) => (
          <a
            key={i.name}
            href="#contact"
            onClick={() => setBusiness(i.option)}
            className={cn(
              "flex min-h-[214px] flex-col justify-between gap-5 rounded-3xl p-7 transition-transform duration-[350ms] hover:-translate-y-1.5 @max-[700px]:min-h-[132px] @max-[700px]:p-[22px]",
              i.tile
            )}
          >
            <b className="text-[clamp(25px,2.2cqw,31px)] leading-[1.14] font-normal tracking-[-0.03em]">
              {i.name}
            </b>
            <span>{i.note}</span>
          </a>
        ))}
      </div>
    </Section>
  )
}
