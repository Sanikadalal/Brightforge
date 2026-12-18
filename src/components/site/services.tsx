"use client"

import { useState, type ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { serviceNames } from "@/lib/site-data"
import { whatsappLink } from "@/lib/site"
import {
  Bubble,
  H2,
  Lead,
  Section,
  Sketch,
  SketchRow,
  linkClass,
} from "./primitives"

const when = (label: string, text: ReactNode, strong?: boolean) => (
  <SketchRow>
    <span className="text-muted-foreground">{label}</span>
    <span className={cn(strong && "font-[550]")}>{text}</span>
  </SketchRow>
)

const lead = (bubble: string, name: string) => (
  <SketchRow>
    <span>{name}</span>
    <Badge variant="tone0">{bubble}</Badge>
  </SketchRow>
)

type Panel = { tile: string; copy: string; sketch: ReactNode }

const panels: Panel[] = [
  {
    tile: "bg-tile-mint",
    copy: "Every lead, customer and follow-up in one place, set up around the steps your team already follows.",
    sketch: (
      <Sketch>
        {lead("New", "Neha Kulkarni")}
        <SketchRow>
          <span>Rohit Sharma</span>
          <Badge variant="tone1">Visit booked</Badge>
        </SketchRow>
        <SketchRow>
          <span>Leela Menon</span>
          <Badge variant="tone1">Visit booked</Badge>
        </SketchRow>
        <SketchRow>
          <span>Imran Shaikh</span>
          <Badge variant="tone2">Closing</Badge>
        </SketchRow>
      </Sketch>
    ),
  },
  {
    tile: "bg-tile-sand",
    copy: "A fast site that explains what you do, looks right on a phone and makes it easy to message you.",
    sketch: (
      <Sketch>
        <div className="border-b border-border px-[18px] py-[13px] text-muted-foreground">
          yourbusiness.com
        </div>
        <div className="px-[22px] py-[30px]">
          <p className="text-[28px] leading-[1.12] font-normal tracking-[-0.03em]">
            What you do, in one clear line.
          </p>
          <div className="flex gap-2 pt-[22px]">
            <span className="rounded-full bg-primary px-[18px] py-2.5 text-primary-foreground">
              Message us
            </span>
          </div>
        </div>
      </Sketch>
    ),
  },
  {
    tile: "bg-tile-mist",
    copy: "Dashboards, client portals, booking and billing tools. If no ready-made product fits, we make one.",
    sketch: (
      <Sketch className="p-[22px]">
        <p className="text-[21px] font-[550]">Your file is in review</p>
        <p className="text-muted-foreground">
          You don&apos;t need to send anything today.
        </p>
        <div className="grid grid-cols-4 gap-1.5 pt-[22px] pb-2.5">
          <span className="h-2 rounded-[9px] bg-primary" />
          <span className="h-2 rounded-[9px] bg-primary" />
          <span className="h-2 rounded-[9px] bg-[#a9c2b2]" />
          <span className="h-2 rounded-[9px] bg-tint-0" />
        </div>
        <p className="text-base text-muted-foreground">Step 3 of 4</p>
      </Sketch>
    ),
  },
  {
    tile: "bg-tile-moss",
    copy: "Android and iPhone apps for your customers or your own team.",
    sketch: (
      <Sketch className="mx-auto w-[min(250px,100%)] rounded-[30px] px-4 pt-6 pb-[18px]">
        <p className="px-1 pb-3 text-xl font-[550]">Today</p>
        <div className="grid gap-2">
          <div className="rounded-[14px] bg-tint-1 px-4 py-3.5">
            Site visit, Baner
            <br />
            <span className="text-muted-foreground">11:00 am</span>
          </div>
          <div className="rounded-[14px] bg-tint-0 px-4 py-3.5">
            Collect papers
            <br />
            <span className="text-muted-foreground">2:30 pm</span>
          </div>
          <div className="rounded-full bg-primary p-3.5 text-center text-primary-foreground">
            Mark as done
          </div>
        </div>
      </Sketch>
    ),
  },
  {
    tile: "bg-tile-mint",
    copy: "The copying, reminding and reporting your team does by hand happens on its own.",
    sketch: (
      <Sketch>
        {when("When", "a customer fills your form", true)}
        {when("Then", "add them to the CRM")}
        {when("Then", "send a WhatsApp reply")}
        {when("Then", "remind your team after 2 days")}
      </Sketch>
    ),
  },
  {
    tile: "bg-tile-sand",
    copy: "An assistant that answers common questions and passes real enquiries to your team.",
    sketch: (
      <Sketch className="flex flex-col gap-2.5 p-5">
        <Bubble className="max-w-[80%] text-[17px]">Are you open on Sunday?</Bubble>
        <Bubble me className="max-w-[84%] text-[17px]">
          Yes, 10 am to 6 pm. Shall I book a visit for you?
        </Bubble>
        <Bubble className="max-w-[80%] text-[17px]">Yes, 11 am please</Bubble>
        <span className="self-end text-muted-foreground">Sent to your team</span>
      </Sketch>
    ),
  },
  {
    tile: "bg-tile-mist",
    copy: "The missing feature or report gets added, without starting again.",
    sketch: (
      <Sketch>
        <SketchRow>
          <span>Your old report screen</span>
          <Badge variant="tone0">Kept</Badge>
        </SketchRow>
        <SketchRow>
          <span>Monthly report in one click</span>
          <Badge variant="tone1">Added</Badge>
        </SketchRow>
        <SketchRow>
          <span>Export to Excel</span>
          <Badge variant="tone1">Added</Badge>
        </SketchRow>
      </Sketch>
    ),
  },
]

export function Services() {
  const [active, setActive] = useState(0)
  const panel = panels[active]

  return (
    <Section id="services" className="pt-[clamp(64px,7cqw,104px)]">
      <H2>What we build</H2>
      <div className="mt-[clamp(32px,3.6cqw,52px)] grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-[clamp(28px,5cqw,80px)] @max-[980px]:grid-cols-1">
        <div>
          {serviceNames.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "block w-full border-b border-line-strong py-3.5 text-left text-[clamp(27px,3.3cqw,48px)] leading-[1.16] font-[350] tracking-[-0.035em] text-faint transition-[color,padding] duration-300 hover:text-foreground",
                i > 1 &&
                  "text-[clamp(22px,2.1cqw,30px)] tracking-[-0.025em] text-faint-2",
                i === active && "pl-[18px] text-foreground"
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <div
            className={cn(
              "flex min-h-[500px] flex-col justify-between gap-7 rounded-3xl p-[clamp(20px,2.6cqw,38px)] transition-colors duration-[400ms] @max-[980px]:min-h-0",
              panel.tile
            )}
          >
            <div key={`c${active}`} className="animate-soft">
              <Lead>{panel.copy}</Lead>
              <a
                href={whatsappLink(
                  `Hi Brightforge, I want to ask about: ${serviceNames[active]}`
                )}
                target="_blank"
                rel="noopener"
                className={cn(linkClass, "mt-2")}
              >
                Ask about this
              </a>
            </div>
            <div key={`s${active}`} className="animate-soft">
              {panel.sketch}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
