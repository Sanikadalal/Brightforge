import { H2, Section } from "./primitives"

const pains = [
  ["Leads get lost in WhatsApp.", "We build a CRM that saves every enquiry."],
  [
    "Your website is old, or you have none.",
    "We build one that shows what you do and gets you messages.",
  ],
  [
    "There are three versions of the same Excel.",
    "We move it into one system that everyone sees.",
  ],
  [
    "Your software does only half the job.",
    "We add what is missing, or build the right one.",
  ],
]

export function Familiar() {
  return (
    <Section>
      <H2 className="pb-[clamp(26px,2.88cqw,42px)]">Sound familiar?</H2>
      <ul className="grid grid-cols-2 gap-x-[clamp(28px,5cqw,80px)] @max-[700px]:grid-cols-1">
        {pains.map(([problem, fix]) => (
          <li
            key={problem}
            className="flex flex-col gap-3 border-t border-line-strong pt-[30px] pb-10 @max-[700px]:pt-6 @max-[700px]:pb-7"
          >
            <p className="text-[clamp(22px,2.2cqw,32px)] leading-[1.18] font-normal tracking-[-0.025em]">
              {problem}
            </p>
            <p className="text-muted-foreground">{fix}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
