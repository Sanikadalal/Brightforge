"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  businesses,
  toneAvatar,
  toneVariant,
  windowViews,
  type BusinessKey,
} from "@/lib/site-data"

const initials = (name: string) =>
  name
    .replace("Dr. ", "")
    .split(/[ ,]+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

const pillButton =
  "rounded-full px-[13px] min-h-11 text-base text-muted-foreground hover:text-foreground"

export function ProductWindow() {
  const [view, setView] = useState(0)
  const [biz, setBiz] = useState<BusinessKey>("re")
  const [selected, setSelected] = useState(0)

  const business = businesses[biz]
  const current = business.rows[selected]

  return (
    <div className="overflow-hidden rounded-[18px] border border-border bg-card text-foreground shadow-[0_34px_80px_-44px_rgba(20,30,70,0.35)]">
      <div
        role="group"
        aria-label="What we can build"
        className="flex flex-wrap items-center gap-1 border-b border-border px-3.5 py-3"
      >
        {windowViews.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === view}
            onClick={() => setView(i)}
            className={cn(
              "min-h-11 rounded-[9px] px-4 text-base text-muted-foreground transition-colors hover:text-foreground @max-[860px]:px-3",
              i === view && "bg-secondary font-[550] text-foreground"
            )}
          >
            {label}
          </button>
        ))}
        <span className="ml-auto px-2.5 text-[15px] text-muted-foreground @max-[860px]:m-0 @max-[860px]:w-full @max-[860px]:py-1">
          Sample data
        </span>
      </div>

      {view === 0 && (
        <div className="grid grid-cols-[minmax(0,17fr)_minmax(0,9fr)] @max-[860px]:grid-cols-1">
          <div className="pb-2.5">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-4 pr-5 pb-2.5 pl-[26px] @max-[700px]:pt-3.5 @max-[700px]:pr-3.5 @max-[700px]:pb-2 @max-[700px]:pl-[18px]">
              <p className="text-[22px] font-semibold tracking-[-0.01em]">
                {business.title}
              </p>
              <div
                role="group"
                aria-label="Type of business"
                className="flex flex-wrap"
              >
                {(Object.keys(businesses) as BusinessKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={key === biz}
                    onClick={() => {
                      setBiz(key)
                      setSelected(0)
                    }}
                    className={cn(
                      pillButton,
                      "@max-[700px]:px-2.5",
                      key === biz &&
                        "bg-tint-1 font-[550] text-ink-1 hover:text-ink-1"
                    )}
                  >
                    {businesses[key].label}
                  </button>
                ))}
              </div>
            </div>

            {business.rows.map((r, i) => (
              <button
                key={r.name}
                type="button"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                className={cn(
                  "grid w-full grid-cols-[44px_minmax(0,1.5fr)_150px_minmax(0,1fr)] items-center text-left gap-3.5 border-t border-border px-[26px] py-[13px] text-base leading-[1.35] transition-colors hover:bg-muted @max-[860px]:grid-cols-[40px_minmax(0,1fr)_auto] @max-[860px]:px-[18px] @max-[860px]:py-3",
                  i === selected && "bg-muted"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 flex-none items-center justify-center rounded-full text-[15px] font-semibold",
                    toneAvatar[r.tone]
                  )}
                >
                  {initials(r.name)}
                </span>
                <span>
                  <b className="block text-[17px] font-semibold">{r.name}</b>
                  <em className="text-muted-foreground not-italic">
                    {r.detail}
                  </em>
                </span>
                <Badge variant={toneVariant[r.tone]} className="justify-self-start">
                  {r.status}
                </Badge>
                <em className="text-muted-foreground not-italic @max-[860px]:hidden">
                  {r.next}
                </em>
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="flex flex-col gap-5 border-l border-border px-7 pt-7 pb-[30px] text-base leading-[1.4] @max-[860px]:border-t @max-[860px]:border-l-0 @max-[860px]:px-[18px] @max-[860px]:py-[22px]"
          >
            <div>
              <b className="block text-[22px] font-semibold tracking-[-0.01em]">
                {current.name}
              </b>
              <span className="text-muted-foreground">{current.detail}</span>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[15px] text-muted-foreground">Next step</dt>
                <dd className="text-[17px] font-[550]">{current.next}</dd>
              </div>
              <div>
                <dt className="text-[15px] text-muted-foreground">Handled by</dt>
                <dd className="text-[17px] font-[550]">{current.owner}</dd>
              </div>
            </dl>
            <div>
              <p className="pb-3 text-[15px] text-muted-foreground">
                What happened
              </p>
              <ul>
                {[...business.activity, `Given to ${current.owner}`].map((a) => (
                  <li
                    key={a}
                    className="relative pr-0 pb-3.5 pl-[22px] before:absolute before:top-[7px] before:left-0 before:size-2 before:rounded-full before:bg-ink-0 after:absolute after:top-[19px] after:-bottom-[3px] after:left-[3.5px] after:w-px after:bg-line-strong last:after:hidden"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {view === 1 && <WebsiteView />}
      {view === 2 && <PhonesView />}
      {view === 3 && <AutomationView />}
    </div>
  )
}

const stage =
  "flex min-h-[534px] items-center justify-center px-[26px] py-[34px] @max-[700px]:min-h-0 @max-[700px]:px-4 @max-[700px]:py-[22px]"

function WebsiteView() {
  return (
    <div className={stage}>
      <div className="w-[min(900px,100%)] animate-soft overflow-hidden rounded-2xl border border-border bg-white">
        <div className="flex items-center gap-[22px] px-[26px] py-[18px]">
          <b className="mr-auto text-[19px] font-[550]">Your business</b>
          <span className="text-muted-foreground">Projects</span>
          <span className="text-muted-foreground">About</span>
          <span className="rounded-full bg-primary px-[18px] py-2 text-primary-foreground">
            Message us
          </span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-3.5 px-3.5 pb-3.5">
          <div className="flex min-h-[340px] flex-col justify-between gap-10 rounded-xl bg-tile-sand px-[26px] py-[30px]">
            <p className="text-[clamp(23px,2.34cqw,33px)] leading-[1.08] font-[350] tracking-[-0.04em]">
              Homes planned around the people in them.
            </p>
            <p className="text-[17px] text-muted-foreground">
              Interior design studio. See finished rooms, ask for a quote, book
              a visit.
            </p>
          </div>
          <div className="grid min-h-[260px] grid-cols-2 grid-rows-[1.5fr_1fr] gap-3.5">
            <div className="col-span-2 flex items-end rounded-xl bg-[#cfdcff] p-4">
              Living room, Indiranagar
            </div>
            <div className="flex items-end rounded-xl bg-tile-mist p-4">
              Kitchen
            </div>
            <div className="flex items-end rounded-xl bg-[#e3d9ff] p-4">
              Study
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const phone =
  "flex w-[250px] flex-col gap-[9px] rounded-[32px] border border-border bg-white px-4 pt-6 pb-5 text-base leading-[1.35] @max-[700px]:nth-[n+2]:hidden"
const phoneCard = "rounded-[14px] bg-tint-0 px-[15px] py-[13px]"
const phoneAction =
  "rounded-full bg-primary px-[15px] py-[13px] text-center text-primary-foreground"

function PhonesView() {
  return (
    <div className={stage}>
      <div className="flex animate-soft flex-wrap items-end justify-center gap-[26px]">
        <div className={phone}>
          <b className="text-xl font-[550]">Your orders</b>
          <div className={cn(phoneCard, "bg-tint-1")}>
            Order 218
            <br />
            <span className="text-muted-foreground">Out for delivery</span>
          </div>
          <div className={phoneCard}>
            Order 204
            <br />
            <span className="text-muted-foreground">Delivered on Monday</span>
          </div>
          <div className={phoneAction}>Order again</div>
        </div>
        <div className={cn(phone, "pb-11")}>
          <b className="text-xl font-[550]">Book a visit</b>
          <div className={cn(phoneCard, "bg-tint-2")}>
            Saturday
            <br />
            <span className="text-muted-foreground">Choose a time</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["10:00", "11:30", "2:00", "4:30"].map((t) => (
              <span
                key={t}
                className={cn(
                  "rounded-xl bg-tint-0 p-3 text-center",
                  t === "11:30" && "bg-primary text-primary-foreground"
                )}
              >
                {t}
              </span>
            ))}
          </div>
          <div className={phoneAction}>Confirm</div>
        </div>
        <div className={phone}>
          <b className="text-xl font-[550]">My day</b>
          <div className={cn(phoneCard, "bg-tint-1")}>
            Site visit, Baner
            <br />
            <span className="text-muted-foreground">11:00 am</span>
          </div>
          <div className={phoneCard}>
            Collect papers
            <br />
            <span className="text-muted-foreground">2:30 pm</span>
          </div>
          <div className={phoneAction}>Mark as done</div>
        </div>
      </div>
    </div>
  )
}

const flow = [
  { label: "When", text: "a customer fills the form on your website", tile: "bg-tile-mint" },
  { label: "Then", text: "save the lead and give it to a team member", tile: "bg-tile-sand" },
  { label: "Then", text: "send a WhatsApp reply with your price list", tile: "bg-tile-mist" },
  { label: "Then", text: "remind your team if nobody calls in 2 days", tile: "bg-tile-moss" },
]

function AutomationView() {
  return (
    <div className={stage}>
      <ol className="grid w-full max-w-[1060px] animate-soft grid-cols-4 gap-[34px] @max-[700px]:grid-cols-1 @max-[700px]:gap-[22px]">
        {flow.map((s) => (
          <li
            key={s.text}
            className={cn(
              "relative flex min-h-[176px] flex-col justify-between gap-4 rounded-[18px] px-5 py-[22px] text-[18px] leading-[1.3] @max-[700px]:min-h-0",
              "after:absolute after:top-1/2 after:left-full after:h-px after:w-[34px] after:bg-line-strong last:after:hidden",
              "@max-[700px]:after:top-full @max-[700px]:after:left-1/2 @max-[700px]:after:h-[22px] @max-[700px]:after:w-px",
              s.tile
            )}
          >
            <span className="text-muted-foreground">{s.label}</span>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
