import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { whatsappLink } from "@/lib/site"
import { H2, H3, Lead, Section } from "./primitives"

const card =
  "group flex min-h-[310px] flex-col rounded-[20px] p-[clamp(24px,2.4cqw,34px)] @max-[980px]:min-h-[230px]"

const quotes = [
  {
    title: "Website",
    copy: "Tell us what your business does and who you want to reach. We suggest a site that fits.",
    tile: "bg-tile-sage",
  },
  {
    title: "Custom CRM",
    copy: "Tell us how your team works today. We build around the steps you already follow.",
    tile: "panel-dark",
  },
  {
    title: "Apps, automation or changes to existing software",
    copy: "Show us what you have or what is missing. We quote after a quick look.",
    tile: "bg-tile-sand",
  },
]

// Prices are deliberately not listed: a number on the page turns away
// businesses with a smaller budget before we have talked to them.
export function Pricing() {
  return (
    <Section id="quote">
      <div className="flex max-w-[820px] flex-col gap-4">
        <H2>Tell us your budget. We&apos;ll build to it.</H2>
        <Lead className="text-muted-foreground">
          Every business is different, so every project gets its own quote. We
          start small if you want to, and add more later.
        </Lead>
      </div>

      <ul className="mt-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] gap-4 @max-[980px]:grid-cols-1">
        {quotes.map((q) => (
          <li key={q.title} className="contents">
            <div className={cn(card, q.tile)}>
              <H3>{q.title}</H3>
              <p className="mt-3 max-w-[26em] text-muted-foreground">
                {q.copy}
              </p>
              <a
                href={whatsappLink(`Hi Brightforge, I want a quote for: ${q.title}`)}
                target="_blank"
                rel="noopener"
                className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-6 text-[clamp(19px,1.76cqw,25px)] tracking-[-0.025em]"
              >
                Get a quote
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </li>
        ))}
      </ul>

      <p className="pt-6 text-muted-foreground">
        The final price depends on features, users and integrations. You get it
        in writing before work starts.
      </p>
    </Section>
  )
}
