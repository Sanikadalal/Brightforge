export const site = {
  name: "Brightforge",
  title: "Brightforge | Software agency in Bengaluru",
  description:
    "Brightforge is a software agency in Bengaluru. We build custom CRMs, websites, apps and automation for businesses in India, the UAE and beyond. Fixed price in writing, a demo every week.",
  // Public address of the site, used for sitemap, canonical and share links.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // Set in .env.local. Until then the page shows the design's placeholders.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const

export const emailLabel = site.email || "[EMAIL]"
export const whatsappLabel = site.whatsappNumber || "[WHATSAPP NUMBER]"

export function whatsappLink(text: string) {
  const number = site.whatsappNumber.replace(/\D/g, "")
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export const defaultWhatsappLink = whatsappLink(
  "Hi Brightforge, I want to talk about my business."
)
