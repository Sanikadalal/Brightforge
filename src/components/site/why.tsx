import { H2, Section, Split } from "./primitives"

const reasons = [
  [
    "Everything in one place",
    "Design, development, launch and support. You do not have to manage three vendors.",
  ],
  [
    "You talk to the builder",
    "No account managers in between. Your message reaches the person writing the software.",
  ],
  [
    "A fixed price in writing",
    "You know the full cost and what is included before work starts.",
  ],
  [
    "A demo every week",
    "You see real progress, try it yourself and ask for changes early.",
  ],
  [
    "Ready to grow",
    "Start with the part you need most. Add users, features and apps later.",
  ],
]

export function Why() {
  return (
    <Section id="why">
      <Split>
        <H2>One team, from first idea to launch.</H2>
        <ul>
          {reasons.map(([title, body]) => (
            <li
              key={title}
              className="grid grid-cols-2 items-baseline gap-x-8 gap-y-2 border-t border-line-strong pt-[26px] pb-[30px] last:border-b @max-[700px]:grid-cols-1"
            >
              <b className="text-[clamp(23px,2.1cqw,30px)] leading-[1.18] font-normal tracking-[-0.025em]">
                {title}
              </b>
              <p className="text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Split>
    </Section>
  )
}
