import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/lib/site-data"
import { H2, Section, Split } from "./primitives"

export function Faq() {
  return (
    <Section>
      <Split>
        <H2>Questions people ask</H2>
        <Accordion defaultValue={["q0"]}>
          {faqs.map((question, i) => (
            <AccordionItem key={question} value={`q${i}`}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                {/* Answers are still drafts in the design. */}
                <p className="mb-7 inline-block rounded-xl border border-dashed border-input px-4 py-2.5 text-muted-foreground">
                  Draft answer
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Split>
    </Section>
  )
}
