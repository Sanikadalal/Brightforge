import Link from "next/link"
import { defaultWhatsappLink, emailLabel, site, whatsappLabel } from "@/lib/site"
import { Container } from "./primitives"

const link =
  "inline-flex min-h-11 items-center text-muted-foreground underline-offset-[5px] hover:text-foreground hover:underline"

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer>
      <Container className="overflow-hidden pt-[clamp(72px,8cqw,120px)] pb-[34px]">
        <p
          aria-hidden="true"
          className="-ml-[0.05em] text-[min(15.4cqw,219px)] leading-[0.95] font-light tracking-[-0.065em] whitespace-nowrap"
        >
          {site.name}
        </p>
        <div className="flex flex-wrap gap-x-7 gap-y-0.5 pt-[22px]">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={link}>
              {n.label}
            </Link>
          ))}
          {site.email ? (
            <a href={`mailto:${site.email}`} className={link}>
              {emailLabel}
            </a>
          ) : (
            <span className={link}>{emailLabel}</span>
          )}
          <a
            href={defaultWhatsappLink}
            target="_blank"
            rel="noopener"
            className={link}
          >
            WhatsApp: {whatsappLabel}
          </a>
          {/* Privacy and Terms pages do not exist yet. */}
          <a href="#privacy" className={link}>
            Privacy
          </a>
          <a href="#terms" className={link}>
            Terms
          </a>
        </div>
      </Container>
    </footer>
  )
}
