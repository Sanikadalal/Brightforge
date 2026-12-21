import {
  CalendarCheck,
  FileText,
  Layers,
  TrendingUp,
  UserCheck,
  type LucideIcon,
} from "lucide-react"
import { H2, Lead, Section, Split } from "./primitives"

const reasons: [LucideIcon, string, string][] = [
  [
    Layers,
    "Everything in one place",
    "Design, development, launch and support. You do not have to manage three vendors.",
  ],
  [
    UserCheck,
    "You talk to the builder",
    "No account managers in between. Your message reaches the person writing the software.",
  ],
  [
    FileText,
    "A fixed price in writing",
    "You know the full cost and what is included before work starts.",
  ],
  [
    CalendarCheck,
    "A demo every week",
    "You see real progress, try it yourself and ask for changes early.",
  ],
  [
    TrendingUp,
    "Ready to grow",
    "Start with the part you need most. Add users, features and apps later.",
  ],
]

export function Why() {
  return (
    <Section id="why">
      <Split>
        {/* The heading stays in view while the reasons scroll past it. */}
        <div className="flex flex-col gap-5 @min-[981px]:sticky @min-[981px]:top-[110px]">
          <H2>One team, from first idea to launch.</H2>
          <Lead className="text-muted-foreground">
            Five promises we keep on every project, big or small.
          </Lead>
        </div>
        <ul>
          {reasons.map(([Icon, title, body]) => (
            <li
              key={title}
              className="why-row group flex items-start gap-[clamp(16px,2cqw,28px)] border-t border-line-strong py-[clamp(19px,2.08cqw,29px)] last:border-b"
            >
              <span className="grid size-[clamp(48px,4.2cqw,64px)] flex-none place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon
                  aria-hidden="true"
                  className="size-[44%]"
                  strokeWidth={1.6}
                />
              </span>
              <div className="flex flex-col gap-2">
                <b className="text-[clamp(22px,2.2cqw,32px)] leading-[1.15] font-normal tracking-[-0.03em]">
                  {title}
                </b>
                <p className="max-w-[32em] text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Split>
    </Section>
  )
}
