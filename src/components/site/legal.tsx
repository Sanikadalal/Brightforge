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
      className="@container overflow-x-clip text-[16px] leading-[1.55]"
    >
      <div className="p-[clamp(8px,1.1cqw,16px)]">
        <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)]">
          <Header />
          <Container>
            <div className="flex flex-col items-start gap-6 pt-[clamp(30px,4.08cqw,60px)] pb-[clamp(35px,4.08cqw,60px)]">
              <h1 className="text-[clamp(34px,5.07cqw,73px)] leading-[1.02] font-[320] tracking-[-0.048em]">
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

      <Section className="pt-[clamp(38px,4.08cqw,60px)]">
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

      <div className="p-[clamp(8px,1.1cqw,16px)] pt-[clamp(57px,6.8cqw,101px)]">
        <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)]">
          <Footer />
        </div>
      </div>
      <WhatsAppFloat />
    </main>
  )
}


