import { H2, H3, Section } from "./primitives"

const steps = [
  ["Chat on WhatsApp", "Tell us what you need built or fixed."],
  [
    "Get a written scope and fixed price",
    "You know what you pay before work starts.",
  ],
  [
    "See a demo every week",
    "Try it yourself and tell us what to change.",
  ],
  [
    "Launch, then support",
    "Your team starts using it and we stay available.",
  ],
]

export function HowItWorks() {
  return (
    <Section>
      <H2>How it works</H2>
      <ol className="mt-[clamp(26px,2.88cqw,45px)] grid grid-cols-4 @max-[700px]:grid-cols-1">
        {steps.map(([title, body]) => (
          <li
            key={title}
            className={
              "relative flex flex-col gap-2.5 pt-[38px] pr-7 " +
              "before:absolute before:top-0 before:left-0 before:size-[15px] before:rounded-full before:bg-primary " +
              "after:absolute after:top-[7px] after:right-2.5 after:left-[25px] after:h-px after:bg-line-strong last:after:hidden " +
              "@max-[700px]:pt-0 @max-[700px]:pr-0 @max-[700px]:pb-[34px] @max-[700px]:pl-9 " +
              "@max-[700px]:before:top-1.5 " +
              "@max-[700px]:after:top-[30px] @max-[700px]:after:right-auto @max-[700px]:after:bottom-0 @max-[700px]:after:left-[7px] @max-[700px]:after:h-auto @max-[700px]:after:w-px"
            }
          >
            <H3>{title}</H3>
            <p className="text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
