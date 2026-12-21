import type { CSSProperties, ReactNode } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Bell,
  Bot,
  Check,
  Globe,
  LayoutDashboard,
  Smartphone,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { whatsappLink } from "@/lib/site"
import { Bubble, H2, Lead, Section, Sketch, linkClass } from "./primitives"
import { servicePages } from "@/lib/services-data"
import { ServiceVerbs } from "./service-verbs"

// The previews below are small looping scenes. They only animate `transform`
// and `opacity` (see the `svc-*` rules in globals.css), so they stay smooth.

const vars = (v: Record<string, number>) => v as unknown as CSSProperties

type Service = {
  label: string
  title: string
  copy: string
  keywords: string[]
  icon: LucideIcon
  tile: string
  /** `wide` spans two columns on desktop; `wideTablet` also on tablet. */
  span?: "wide" | "wide-desktop"
  scene: ReactNode
}

function Cursor({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={cn("size-5 drop-shadow", className)}
    >
      <path
        d="M3 2l13 7-5.5 1.6L8 16z"
        fill="#0a1020"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const crmCols = ["New", "Visit booked", "Closing"]

const services: Service[] = [
  {
    label: "Organise",
    title: "A CRM your team will actually use",
    copy: "Every lead, customer and follow-up in one place, set up around the steps you already follow. Nothing slips, and you see it all on one screen.",
    keywords: ["Never lose a lead", "Follow-up reminders", "Owner dashboard"],
    icon: Users,
    tile: "bg-tile-mint",
    span: "wide",
    scene: (
      <Sketch className="w-full self-center p-4">
        <div className="grid grid-cols-3 gap-2.5 text-[13px]">
          {crmCols.map((c, ci) => (
            <div key={c} className="flex flex-col gap-2">
              <span className="px-1 text-muted-foreground">{c}</span>
              {ci === 0 ? (
                <div className="svc-lead rounded-lg border border-primary bg-card px-2.5 py-2 shadow-sm">
                  <p className="font-[550]">Neha K.</p>
                  <p className="text-muted-foreground">2 BHK, Baner</p>
                </div>
              ) : (
                <div className="rounded-lg bg-tint-0 px-2.5 py-2">
                  <p className="font-[550]">{ci === 1 ? "Rohit S." : "Imran S."}</p>
                  <p className="text-muted-foreground">
                    {ci === 1 ? "Sat, 11 am" : "Token paid"}
                  </p>
                </div>
              )}
              <div className="h-[46px] rounded-lg bg-tint-0/60" />
              <div className="h-[46px] rounded-lg bg-tint-0/40" />
              <div className="h-[46px] rounded-lg bg-tint-0/25" />
            </div>
          ))}
        </div>
      </Sketch>
    ),
  },
  {
    label: "Attract",
    title: "Websites that bring in customers",
    copy: "Fast to load, sharp on every phone, and built so a visitor can message you in one tap.",
    keywords: ["Loads fast", "Mobile first", "One-tap WhatsApp"],
    icon: Globe,
    tile: "bg-tile-sand",
    scene: (
      <Sketch className="w-full">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="ml-2 text-[13px] text-muted-foreground">
            yourbusiness.com
          </span>
        </div>
        <div className="relative px-5 pt-5 pb-7">
          <p className="text-[21px] leading-[1.15] tracking-[-0.03em]">
            What you do, in one clear line.
          </p>
          <span className="relative mt-4 inline-block">
            <span className="svc-press inline-block rounded-full bg-primary px-4 py-2 text-[15px] text-primary-foreground">
              Message us
            </span>
            <Cursor className="svc-cursor absolute top-[55%] left-[62%]" />
          </span>
          <span className="svc-toast absolute right-4 bottom-3 rounded-full bg-tint-1 px-3 py-1 text-[13px] text-ink-1">
            WhatsApp opened
          </span>
        </div>
      </Sketch>
    ),
  },
  {
    label: "Reach",
    title: "Mobile apps for customers and staff",
    copy: "Android and iPhone apps built to the same standard as everything else we ship.",
    keywords: ["Android + iPhone", "Field teams", "Customer apps"],
    icon: Smartphone,
    tile: "bg-tile-moss",
    scene: (
      <div className="svc-float mx-auto w-[210px]">
        <Sketch className="relative rounded-[20px] px-3.5 pt-4 pb-3.5">
          <p className="px-1 pb-2 text-[17px] font-[550]">Today</p>
          <div className="grid gap-1.5 text-[14px]">
            <div className="rounded-[12px] bg-tint-1 px-3 py-2.5">
              Site visit, Baner
              <span className="block text-muted-foreground">11:00 am</span>
            </div>
            <div className="rounded-[12px] bg-tint-0 px-3 py-2.5">
              Collect papers
              <span className="block text-muted-foreground">2:30 pm</span>
            </div>
          </div>
          <div className="svc-banner absolute inset-x-2 top-2 flex items-center gap-2 rounded-[14px] bg-primary px-3 py-2 text-[13px] text-primary-foreground shadow-md">
            <Bell aria-hidden="true" className="size-3.5 shrink-0" />
            New enquiry, 2 BHK
          </div>
        </Sketch>
      </div>
    ),
  },
  {
    label: "Build",
    title: "Custom software, made to fit",
    copy: "Dashboards, client portals, booking and billing tools. If no ready-made product fits your business, we build the one that does.",
    keywords: ["Client portals", "Billing", "Dashboards"],
    icon: LayoutDashboard,
    tile: "bg-tile-mist",
    span: "wide",
    scene: (
      <Sketch className="flex w-full flex-col p-4">
        <div className="flex items-center justify-between gap-2 pb-3">
          <p className="text-[17px] font-[550]">Invoices this month</p>
          <span className="shrink-0 rounded-full bg-tint-1 px-2.5 py-0.5 text-[13px] text-ink-1">Sample data</span>
        </div>
        <div className="flex min-h-[150px] flex-1 items-end gap-2.5">
          {[0.45, 0.7, 0.55, 0.9, 0.65, 1].map((h, i) => (
            <span
              key={i}
              className="svc-bar flex-1 rounded-t-md bg-primary/85"
              style={{ height: `${h * 100}%`, ...vars({ "--s": i }) }}
            />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[14px]">
          <div className="rounded-lg bg-tint-0 px-3 py-2">
            <span className="text-muted-foreground">Paid</span>
            <p className="font-[550]">18 invoices</p>
          </div>
          <div className="rounded-lg bg-tint-2 px-3 py-2">
            <span className="text-muted-foreground">Due</span>
            <p className="font-[550]">4 invoices</p>
          </div>
        </div>
      </Sketch>
    ),
  },
  {
    label: "Automate",
    title: "Automation that does the busywork",
    copy: "The copying, reminding and reporting your team does by hand now happens on its own.",
    keywords: ["No copy-paste", "Auto replies", "Smart reminders"],
    icon: Workflow,
    tile: "bg-tile-mint",
    scene: (
      <Sketch className="w-full text-[15px]">
        {[
          ["When", "a customer fills your form"],
          ["Then", "add them to the CRM"],
          ["Then", "send a WhatsApp reply"],
        ].map(([k, v], i) => (
          <div
            key={v}
            className="relative flex items-center gap-3 border-t border-border px-4 py-3 first:border-t-0"
            style={vars({ "--s": i })}
          >
            <span className="svc-lit absolute inset-0 bg-tint-0" />
            <span className="relative w-10 text-muted-foreground">{k}</span>
            <span className="relative flex-1">{v}</span>
            <span className="svc-check relative grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
              <Check aria-hidden="true" className="size-3" strokeWidth={3} />
            </span>
          </div>
        ))}
      </Sketch>
    ),
  },
  {
    label: "Respond",
    title: "AI chatbots that reply 24/7",
    copy: "An assistant that answers common questions at any hour, books the visit, and passes real enquiries to your team.",
    keywords: ["Instant answers", "Captures leads", "Hands off to you"],
    icon: Bot,
    tile: "bg-tile-sand",
    span: "wide-desktop",
    scene: (
      <Sketch className="flex w-full flex-col gap-2 self-center p-4">
        <Bubble className="svc-m1 max-w-[80%] text-[15px]">
          Are you open on Sunday?
        </Bubble>
        <Bubble me className="svc-m2 max-w-[86%] text-[15px]">
          Yes, 10 am to 6 pm. Shall I book a visit?
        </Bubble>
        <Bubble className="svc-m3 max-w-[80%] text-[15px]">
          Yes, 11 am please
        </Bubble>
        <Bubble me className="svc-m4 max-w-[86%] text-[15px]">
          Booked for Sunday, 11 am. Your team has been told.
        </Bubble>
        <span className="svc-typing self-end rounded-full bg-primary px-3.5 py-2.5">
          <i />
          <i />
          <i />
        </span>
      </Sketch>
    ),
  },
]

export function Services() {
  return (
    <Section id="services" className="pt-[clamp(44px,4.76cqw,71px)]">
      <div className="mx-auto flex max-w-[780px] flex-col items-center gap-4 text-center">
        <H2>
          Six ways we grow your business, from one team that owns the result.
        </H2>
        <Lead className="text-muted-foreground">
          No handoffs between agencies. The same people design, build, launch
          and support it.
        </Lead>
      </div>
      <ServiceVerbs
        items={services.map(({ label, title }) => ({ label, title }))}
      />

      <ul className="svc-grid mt-[clamp(24px,2.72cqw,41px)]">
        {services.map((s, i) => (
          <li
            key={s.title}
            id={`svc-${i}`}
            style={vars({ "--i": i % 3 })}
            className={cn(
              "svc-item svc-reveal",
              s.span === "wide" && "svc-wide",
              s.span === "wide-desktop" && "svc-wide-desktop"
            )}
          >
            <article
              className={cn(
                "svc-card group relative rounded-[20px] border border-border",
                s.tile
              )}
            >
              <div className="svc-preview">{s.scene}</div>

              <div className="svc-text flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="svc-icon grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
                    <s.icon
                      aria-hidden="true"
                      className="size-[18px]"
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="text-[16px] font-[550] text-muted-foreground">
                    {s.label}
                  </span>
                </div>
                <h3 className="text-[25px] leading-[1.2] font-[550] tracking-[-0.012em] text-balance">
                  {s.title}
                </h3>
                <p className="text-muted-foreground">{s.copy}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {s.keywords.map((k) => (
                    <li
                      key={k}
                      className="rounded-full bg-card/70 px-3 py-1 text-[14px]"
                    >
                      {k}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${servicePages[i].slug}`}
                  className={cn(linkClass, "mt-auto w-fit gap-1.5 no-underline")}
                >
                  See what you get
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-[clamp(19px,2.08cqw,29px)] text-center text-muted-foreground">
        Already have software?{" "}
        <a
          href={whatsappLink(
            "Hi Brightforge, I want changes made to my existing software."
          )}
          target="_blank"
          rel="noopener"
          className="font-[550] text-foreground underline decoration-line-strong underline-offset-[6px] hover:decoration-current"
        >
          We add the missing feature or report without starting again.
        </a>
      </p>
    </Section>
  )
}
