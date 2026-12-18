import { ClientReviews } from "@/components/site/client-reviews"
import { Contact } from "@/components/site/contact"
import { Demo } from "@/components/site/demo"
import { EnquiryProvider } from "@/components/site/enquiry"
import { Faq } from "@/components/site/faq"
import { Familiar } from "@/components/site/familiar"
import { Footer } from "@/components/site/footer"
import { Founder } from "@/components/site/founder"
import { TopPanel } from "@/components/site/hero"
import { HowItWorks } from "@/components/site/how-it-works"
import { Industries } from "@/components/site/industries"
import { Container } from "@/components/site/primitives"
import { Pricing } from "@/components/site/pricing"
import { ProductWindow } from "@/components/site/product-window"
import { Reviews } from "@/components/site/reviews"
import { Services } from "@/components/site/services"
import { WhatsAppFloat } from "@/components/site/whatsapp-float"
import { Why } from "@/components/site/why"
import { Work } from "@/components/site/work"
import { clientReviews } from "@/lib/site-data"
import { site } from "@/lib/site"

export default function Home() {
  return (
    // The page is a size container: `cqw` units and `@max-*` variants below
    // respond to this element's width, not the viewport's.
    <main
      id="top"
      className="@container overflow-x-clip text-[18px] leading-[1.55]"
    >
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
            address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <EnquiryProvider>
        <TopPanel />
        <Container>
          <div className="relative -mt-[316px]">
            <ProductWindow />
          </div>
        </Container>
        <Familiar />
        <Services />
        <Work />
        <Why />
        <div className="h-[60px]" />
        <Demo />
        <Industries />
        <HowItWorks />
        <Pricing />
        <Reviews hasReviews={clientReviews.length > 0} />
        <ClientReviews reviews={clientReviews} />
        <Founder />
        <Faq />
        <div className="p-[clamp(8px,1.1cqw,16px)] pt-[clamp(84px,10cqw,148px)]">
          <div
            id="contact"
            className="panel-dark rounded-[clamp(20px,2.2cqw,32px)]"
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
