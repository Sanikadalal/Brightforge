"use client"

import { useState } from "react"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { site, defaultWhatsappLink } from "@/lib/site"

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#quote", label: "Get a quote" },
  { href: "/#contact", label: "Contact" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="mx-auto grid min-h-[92px] w-full max-w-[1180px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-[clamp(20px,3.4cqw,48px)] @max-[980px]:grid-cols-[auto_1fr] @max-[700px]:min-h-[76px]">
      <nav
        aria-label="Main"
        className={cn(
          "-ml-[15px] flex @max-[980px]:col-span-full @max-[980px]:row-start-2 @max-[980px]:m-0 @max-[980px]:flex-col @max-[980px]:pb-4",
          !open && "@max-[980px]:hidden"
        )}
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center px-[15px] text-[17px] text-muted-foreground transition-colors hover:text-foreground @max-[980px]:min-h-14 @max-[980px]:border-t @max-[980px]:px-0 @max-[980px]:text-[22px] @max-[980px]:text-foreground"
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-2xl font-medium tracking-[-0.03em] @max-[980px]:col-start-1 @max-[980px]:row-start-1"
      >
        {site.name}
      </Link>

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="hidden min-h-[46px] items-center justify-self-end rounded-full px-5 text-base font-[550] shadow-[inset_0_0_0_1px_var(--line-strong)] @max-[980px]:col-start-2 @max-[980px]:row-start-1 @max-[980px]:inline-flex"
      >
        {open ? "Close" : "Menu"}
      </button>

      <a
        href={defaultWhatsappLink}
        target="_blank"
        rel="noopener"
        className={cn(
          buttonVariants({ size: "sm" }),
          "justify-self-end @max-[980px]:hidden"
        )}
      >
        WhatsApp
      </a>
    </header>
  )
}
