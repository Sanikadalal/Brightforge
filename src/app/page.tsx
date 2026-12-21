import { ButterBlueprint } from "@/components/site/butter-blueprint"
import { ButterFaq } from "@/components/site/butter-faq"
import { ButterHero } from "@/components/site/butter-hero"
import { ButterNav } from "@/components/site/butter-nav"
import { ButterThreeWays } from "@/components/site/butter-three-ways"
import { ButterTimeline } from "@/components/site/butter-timeline"
import { Contact } from "@/components/site/contact"
import { EnquiryProvider } from "@/components/site/enquiry"
import { Footer } from "@/components/site/footer"
import { WhatsAppFloat } from "@/components/site/whatsapp-float"
import { site } from "@/lib/site"

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-x-clip bg-[#f7f7f7] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: site.name,
            url: site.url,
            description: site.description,
            founder: { "@type": "Person", name: "Sanika Dalal" },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Bengaluru",
              addressCountry: "IN",
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <EnquiryProvider>
        <ButterNav />
        <ButterHero />
        <ButterTimeline />
        <ButterThreeWays />
        <ButterBlueprint />
        <ButterFaq />
        <div className="px-2 pb-2 sm:px-4 sm:pb-4">
          <div
            id="contact"
            className="panel-dark overflow-hidden rounded-[28px] sm:rounded-[36px]"
          >
            <Contact />
            <Footer />
          </div>
        </div>
        <WhatsAppFloat />
      </EnquiryProvider>
    </main>
  )
}
