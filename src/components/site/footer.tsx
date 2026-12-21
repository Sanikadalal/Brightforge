import Link from "next/link"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { defaultWhatsappLink, site, whatsappLabel } from "@/lib/site"

const columns = [
  {
    title: "Navigation",
    links: [
      { href: "/#timeline", label: "Interactive demo" },
      { href: "/#ways", label: "Services" },
      { href: "/#blueprint", label: "How we ship" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { href: "/#ways", label: "Custom CRMs" },
      { href: "/#ways", label: "Websites & Apps" },
      { href: "/#ways", label: "AI Agents" },
      { href: "/#ways", label: "Workflow Automation" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/10 pt-14 pb-8 sm:pt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top editorial row: Brand promise left, scannable link columns right */}
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-16 sm:pb-16">
          <div className="max-w-[380px]">
            <Link
              href="/#top"
              className="inline-flex items-center gap-2.5 text-[16px] font-semibold tracking-[-0.02em] text-white"
            >
              <span
                aria-hidden="true"
                className="grid size-6 place-items-center rounded-full bg-white text-[12px] font-bold text-[#111111]"
              >
                B
              </span>
              <span>{site.name}</span>
            </Link>
            <p className="mt-4 text-[15px] leading-[1.6] text-white/60">
              Custom software, CRMs, landing websites, and AI automation. Built
              directly by engineers in Bengaluru for teams worldwide.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-white/75">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              <span>Available for new projects</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[11px] text-white/40">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[14px] text-white/75 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[11px] text-white/40">Connect</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={defaultWhatsappLink}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-[14px] text-white/85 transition-colors hover:text-white"
                  >
                    WhatsApp
                    <ArrowUpRight className="size-3.5 text-white/45" />
                  </a>
                  <p className="mt-0.5 font-mono text-[11px] text-white/40">
                    {whatsappLabel}
                  </p>
                </li>
                <li className="text-[13px] text-white/45">Bengaluru, IN</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental sculpted wordmark */}
        <div className="select-none overflow-hidden border-t border-white/10 pt-8 sm:pt-10">
          <p
            aria-hidden="true"
            className="butter-wordmark -mb-[0.06em] -ml-[0.03em] text-center text-[clamp(48px,14.8vw,208px)] leading-[0.84] font-semibold tracking-[-0.06em] whitespace-nowrap"
          >
            {site.name}
          </p>
        </div>

        {/* Minimal bottom utility bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-white/45">
          <span>© 2026 {site.name}. Bengaluru, India.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
