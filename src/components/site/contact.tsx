"use client"

import { useState } from "react"
import { ArrowUpRight, Check } from "lucide-react"
import { countries, needs } from "@/lib/site-data"
import { whatsappLink } from "@/lib/site"
import { useEnquiry } from "./enquiry"
import { WhatsAppIcon } from "./primitives"

const edge = [
  ["You talk to the builder", "No account manager in between."],
  ["A fixed price in writing", "And a working demo every week."],
  [
    "We build our own products too",
    "A CA firm product, a Mac video editor and an AI agent workspace.",
  ],
]

export function Contact() {
  const { business } = useEnquiry()
  const [country, setCountry] = useState("")
  const [use, setUse] = useState<string[]>([])
  const [budget, setBudget] = useState("")
  const [details, setDetails] = useState("")

  const toggle = (value: string) =>
    setUse((u) => (u.includes(value) ? u.filter((x) => x !== value) : [...u, value]))

  const message = [
    "Hi Brightforge.",
    business ? `Business: ${business}` : null,
    `Country: ${country || "-"}`,
    `We need: ${use.join(", ") || "-"}`,
    `Budget: ${budget.trim() || "-"}`,
    `Details: ${details.trim() || "-"}`,
  ]
    .filter(Boolean)
    .join("\n")

  return (
    <div className="mx-auto max-w-[1280px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-[clamp(32px,4.2vw,54px)] leading-[1.04] font-medium tracking-[-0.04em] text-white">
            Tell us what you want to build.
          </h2>
          <p className="max-w-[460px] text-[17px] leading-[1.55] text-white/65">
            Answer a few questions. WhatsApp opens with your answers filled in,
            and you press send.
          </p>
          {business && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-[12px] text-white">
              Industry selected: {business}
            </div>
          )}
          <ul className="mt-2 space-y-5">
            {edge.map(([title, body]) => (
              <li key={title} className="flex gap-4">
                <span className="mt-1 grid size-6 flex-none place-items-center rounded-full bg-white text-[#111111]">
                  <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-[17px] font-medium text-white">{title}</p>
                  <p className="mt-0.5 text-[14px] text-white/60">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-6 rounded-[28px] border border-white/10 bg-[#181818] p-6 sm:p-8"
        >
          <fieldset className="border-0 p-0">
            <legend className="text-[14px] font-medium text-white/85">
              What do you need?
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {needs.map((n) => {
                const checked = use.includes(n)
                return (
                  <label
                    key={n}
                    className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors ${
                      checked
                        ? "border-white bg-white text-[#111111]"
                        : "border-white/15 bg-[#222222] text-white/80 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(n)}
                      className="sr-only"
                    />
                    {checked && <Check className="size-3.5" strokeWidth={2.5} />}
                    {n}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="c-country" className="text-[13px] font-medium text-white/75">
                Which country are you in?
              </label>
              <select
                id="c-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="h-12 w-full rounded-xl border border-white/15 bg-[#111111] px-4 text-[15px] text-white outline-none focus-visible:border-white"
              >
                <option value="">Choose one</option>
                {countries.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="c-budget" className="text-[13px] font-medium text-white/75">
                Your budget (optional)
              </label>
              <input
                id="c-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Not sure yet is fine"
                className="h-12 w-full rounded-xl border border-white/15 bg-[#111111] px-4 text-[15px] text-white placeholder:text-white/35 outline-none focus-visible:border-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="c-need" className="text-[13px] font-medium text-white/75">
              Anything else we should know?
            </label>
            <textarea
              id="c-need"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Share a quick note about your team, workflow, or deadline..."
              className="min-h-[104px] w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none focus-visible:border-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#111111] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#eaeaea]"
            >
              <WhatsAppIcon className="size-4" />
              Continue on WhatsApp
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
