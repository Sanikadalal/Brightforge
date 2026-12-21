import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { whatsappLink } from "@/lib/site"
import { serviceBySlug, servicePages } from "@/lib/services-data"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import {
  Container,
  H2,
  H3,
  Lead,
  Section,
  WhatsAppIcon,
} from "@/components/site/primitives"
import { WhatsAppFloat } from "@/components/site/whatsapp-float"

export function ServiceView({ slug }: { slug: string }) {
  const service = serviceBySlug(slug)
  if (!service) notFound()

  const link = whatsappLink(service.ask)
  const others = servicePages.filter((s) => s.slug !== service.slug)

  return (
    <main
      id="top"
      className="@container overflow-x-clip text-[16px] leading-[1.55]"
    >
      <div className="p-[clamp(8px,1.1cqw,16px)]">
        <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)]">
          <Header />
          <Container>
            <div className="flex flex-col items-start gap-6 pt-[clamp(30px,5.58cqw,80px)] pb-[clamp(48px,6cqw,96px)]">
              <Link
                href="/#services"
                className="inline-flex min-h-11 items-center text-muted-foreground hover:text-foreground"
              >
                All services
              </Link>
              <h1 className="max-w-[14em] text-[clamp(36px,5.6cqw,80px)] leading-[1.04] font-[320] tracking-[-0.045em] text-balance">
                {service.title}
              </h1>
              <Lead className="max-w-[620px] text-muted-foreground">
                {service.intro}
              </Lead>
              <a
                href={link}
                target="_blank"
                rel="noopener"
                className={buttonVariants()}
              >
                <WhatsAppIcon className="size-5" />
                Get a quote on WhatsApp
              </a>
            </div>
          </Container>
        </div>
      </div>

      <Section>
        <H2>What you get</H2>
        <ul className="mt-[clamp(24px,3cqw,44px)] grid grid-cols-2 gap-x-[clamp(28px,5cqw,80px)] @max-[700px]:grid-cols-1">
          {service.gets.map(([title, body]) => (
            <li
              key={title}
              className="flex gap-4 border-t border-line-strong py-[clamp(20px,2.2cqw,30px)]"
            >
              <span className="mt-0.5 grid size-7 flex-none place-items-center rounded-full bg-primary text-primary-foreground">
                <Check aria-hidden="true" className="size-4" strokeWidth={2.4} />
              </span>
              <div className="flex flex-col gap-1.5">
                <H3 as="p">{title}</H3>
                <p className="text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <H2>A good fit if</H2>
        <ul className="mt-[clamp(24px,3cqw,44px)] flex max-w-[760px] flex-col">
          {service.fitIf.map((line) => (
            <li
              key={line}
              className="border-t border-line-strong py-[clamp(18px,2cqw,26px)] text-[clamp(18px,1.6cqw,22px)] leading-[1.4] last:border-b"
            >
              {line}
            </li>
          ))}
        </ul>
        <p className="pt-6 text-muted-foreground">
          You get a fixed price in writing before work starts, and a demo every
          week.
        </p>
      </Section>

      <Section>
        <H2>Other things we build</H2>
        <ul className="mt-[clamp(24px,3cqw,44px)] grid grid-cols-3 gap-4 @max-[980px]:grid-cols-2 @max-[700px]:grid-cols-1">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full min-h-[120px] flex-col justify-between gap-4 rounded-[20px] bg-tile-mint p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="text-[19px] font-[550] tracking-[-0.012em]">
                  {s.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  {s.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <div className="p-[clamp(8px,1.1cqw,16px)] pt-[clamp(57px,6.8cqw,101px)]">
        <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)]">
          <Container className="flex flex-col items-start gap-6 pt-[clamp(30px,5.58cqw,80px)]">
            <H2>Tell us what you need.</H2>
            <Lead className="max-w-[560px] text-muted-foreground">
              Describe your business in a message. We reply with questions and
              a written quote.
            </Lead>
            <a
              href={link}
              target="_blank"
              rel="noopener"
              className={cn(buttonVariants())}
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
            </a>
          </Container>
          <Footer />
        </div>
      </div>

      <WhatsAppFloat href={link} />
    </main>
  )
}
