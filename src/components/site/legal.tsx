import { Footer } from "./footer"
import { Header } from "./header"
import { Container, H3, Lead, Section } from "./primitives"
import { WhatsAppFloat } from "./whatsapp-float"

export type LegalSection = { heading: string; body: React.ReactNode }

/** Shared layout for the Privacy and Terms pages. */
export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <main
      id="top"
      className="@container overflow-x-clip text-[18px] leading-[1.55]"
    >
      <div className="p-[clamp(8px,1.1cqw,16px)]">
        <div className="panel-dark rounded-[clamp(20px,2.2cqw,32px)]">
          <Header />
          <Container>
            <div className="flex flex-col items-start gap-6 pt-[clamp(44px,6cqw,88px)] pb-[clamp(52px,6cqw,88px)]">
              <h1 className="text-[clamp(43px,6.5cqw,94px)] leading-[1.02] font-[320] tracking-[-0.048em]">
                {title}
              </h1>
              <Lead className="max-w-[640px] text-muted-foreground">
                {intro}
              </Lead>
              <p className="text-base text-muted-foreground">
                Last updated {updated}
              </p>
            </div>
          </Container>
        </div>
      </div>

      <Section className="pt-[clamp(56px,6cqw,88px)]">
        <div className="flex max-w-[44em] flex-col gap-[clamp(32px,3.4cqw,48px)] [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1.5">
          {sections.map((s, i) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <H3>
                {i + 1}. {s.heading}
              </H3>
              <div className="flex flex-col gap-3 text-muted-foreground">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </Section>

      <div className="p-[clamp(8px,1.1cqw,16px)] pt-[clamp(84px,10cqw,148px)]">
        <div className="panel-dark rounded-[clamp(20px,2.2cqw,32px)]">
          <Footer />
        </div>
      </div>
      <WhatsAppFloat />
    </main>
  )
}


