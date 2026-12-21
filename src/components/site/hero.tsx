import { Fragment } from "react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { defaultWhatsappLink } from "@/lib/site"
import { Container, Lead, WhatsAppIcon } from "./primitives"
import { Header } from "./header"

// Customer messages that float around the headline on wide screens.
const bubbles = [
  { text: "Our website looks old", side: "ml", pos: "left-[4%] top-[18px]" },
  { text: "Did anyone call Mr. Iyer back?", side: "mr", pos: "right-[2%] top-[38px]" },
  { text: "Which Excel is the latest?", side: "ml", pos: "-left-[1%] top-[372px]" },
  { text: "Can we get an app for this?", side: "mr", pos: "right-0 top-[428px]" },
] as const

const headline = "We build the software your business runs on."

export function TopPanel() {
  return (
    <div className="p-[clamp(8px,1.1cqw,16px)]">
      <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)] pb-[300px]">
        <Header />
        <Container>
          <div className="hero-stage relative flex flex-col items-center gap-[30px] pt-[clamp(30px,5.58cqw,80px)] pb-[clamp(35px,4.08cqw,60px)] text-center @max-[700px]:items-start @max-[700px]:gap-6 @max-[700px]:text-left">
            <h1 className="max-w-[11.8em] text-[clamp(34px,5.07cqw,73px)] leading-[1.02] font-[320] tracking-[-0.048em] text-balance">
              {headline.split(" ").map((word, i) => (
                <Fragment key={i}>
                  <span
                    className="hero-word"
                    style={{ "--w": i } as React.CSSProperties}
                  >
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <Lead className="max-w-[640px] text-muted-foreground">
              Brightforge is a software agency in Bengaluru. We build custom
              CRMs, websites, apps, automation and AI for businesses in India, the
              UAE and beyond. You get a fixed price in writing and a demo every
              week.
            </Lead>
            <div className="flex flex-wrap gap-3 @max-[700px]:w-full">
              <a
                href={defaultWhatsappLink}
                target="_blank"
                rel="noopener"
                className={cn(
                  buttonVariants(),
                  "@max-[860px]:w-full"
                )}
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
              </a>
              <a
                href="#work"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "@max-[860px]:w-full"
                )}
              >
                See our work
              </a>
            </div>

            {bubbles.map((b, i) => (
              <span
                key={b.text}
                aria-hidden="true"
                style={
                  {
                    "--i": i,
                    "--dir": b.side === "ml" ? 1 : -1,
                  } as React.CSSProperties
                }
                className={cn(
                  "hero-msg absolute rounded-2xl bg-[#1b2644] px-[17px] py-[11px] text-base leading-[1.3] whitespace-nowrap text-[#c7d2ee] @max-[1180px]:hidden",
                  b.side === "ml" ? "rounded-bl-[4px]" : "rounded-br-[4px]",
                  b.pos
                )}
              >
                {b.text}
              </span>
            ))}
          </div>
        </Container>
      </div>
    </div>
  )
}
