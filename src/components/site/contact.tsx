"use client"

import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { businessOptions, countries, needs } from "@/lib/site-data"
import { emailLabel, site, whatsappLink } from "@/lib/site"
import { Container, H2, Lead, Split, WhatsAppIcon, linkClass } from "./primitives"
import { useEnquiry } from "./enquiry"

const select =
  "h-[54px] w-full rounded-xl border border-input bg-white px-4 text-base text-[#22302a] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

const field = "flex min-w-0 flex-col gap-2"

export function Contact() {
  const { business, setBusiness } = useEnquiry()
  const [country, setCountry] = useState("")
  const [use, setUse] = useState<string[]>([])
  const [details, setDetails] = useState("")

  const toggle = (value: string) =>
    setUse((u) => (u.includes(value) ? u.filter((x) => x !== value) : [...u, value]))

  const message = [
    "Hi Brightforge.",
    `Business: ${business || "-"}`,
    `Country: ${country || "-"}`,
    `We need: ${use.join(", ") || "-"}`,
    `Details: ${details.trim() || "-"}`,
  ].join("\n")

  return (
    <Container className="pt-[clamp(56px,7.4cqw,110px)]">
      <Split className="grid-cols-[minmax(0,6fr)_minmax(0,7fr)] items-start">
        <div className="flex flex-col gap-[22px]">
          <H2>Tell us what you want to build.</H2>
          <Lead className="text-muted-foreground">
            Answer four questions. WhatsApp opens with your answers filled in,
            and you press send.
          </Lead>
        </div>

        {/* No submit: the form only builds the WhatsApp message. */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-[26px]"
        >
          <div className="grid grid-cols-2 gap-x-[18px] gap-y-[22px] @max-[700px]:grid-cols-1">
            <div className={field}>
              <Label htmlFor="c-biz">What is your business?</Label>
              <select
                id="c-biz"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                className={select}
              >
                <option value="">Choose one</option>
                {businessOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className={field}>
              <Label htmlFor="c-country">Which country are you in?</Label>
              <select
                id="c-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className={select}
              >
                <option value="">Choose one</option>
                {countries.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>

          <fieldset className={cn(field, "border-0 p-0")}>
            <legend className="font-medium">What do you need?</legend>
            <div className="flex flex-wrap gap-2 pt-2">
              {needs.map((n) => (
                <label
                  key={n}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-white px-[18px] text-[#22302a] has-checked:bg-tint-1"
                >
                  <input
                    type="checkbox"
                    checked={use.includes(n)}
                    onChange={() => toggle(n)}
                    className="m-0 size-5 flex-none accent-[#2f4a3e]"
                  />
                  {n}
                </label>
              ))}
            </div>
          </fieldset>

          <div className={field}>
            <Label htmlFor="c-need">Tell us a little more</Label>
            <Textarea
              id="c-need"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener"
              className={buttonVariants()}
            >
              <WhatsAppIcon className="size-5" />
              Continue on WhatsApp
            </a>
            {site.email ? (
              <a href={`mailto:${site.email}`} className={linkClass}>
                Or email {emailLabel}
              </a>
            ) : (
              <span className="text-muted-foreground">Or email {emailLabel}</span>
            )}
          </div>
        </form>
      </Split>
    </Container>
  )
}
