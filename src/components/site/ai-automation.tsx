import type { CSSProperties } from "react"
import { ArrowRight, Check, Plug, SlidersHorizontal, Sparkles } from "lucide-react"
import { whatsappLink } from "@/lib/site"
import { H2, Lead, Section, linkClass } from "./primitives"

const points = [
  {
    Icon: Check,
    title: "Automate the busywork",
    body: "Copying data, reminders, follow-ups and weekly reports run on their own.",
  },
  {
    Icon: Sparkles,
    title: "Add AI where it helps",
    body: "Chatbots that answer customers, and assistants that draft replies and summarise documents.",
  },
  {
    Icon: SlidersHorizontal,
    title: "Shaped to your firm",
    body: "Tell us how you work. We build it that way and connect it to the tools you already use.",
  },
] as const

// Tasks that tick themselves off, one after another, using the looping
// `svc-check` animation from globals.css.
const tasks = [
  "Reply to the new enquiry",
  "Remind the client about the due date",
  "Update the client sheet",
  "Send the owner the weekly report",
]

export function AiAutomation() {
  return (
    <Section id="ai">
      <div className="grid grid-cols-[minmax(0,6fr)_minmax(0,5fr)] items-center gap-[clamp(28px,5cqw,80px)] @max-[980px]:grid-cols-1">
        <div className="flex flex-col gap-6">
          <H2>Let AI and automation take the repeat work off your team.</H2>
          <Lead className="max-w-[34em] text-muted-foreground">
            We automate the tasks your people do every day and add AI to your
            firm, built around how you work. Not a one-size-fits-all tool.
          </Lead>

          <ul className="mt-2 flex flex-col gap-5">
            {points.map(({ Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <span className="mt-0.5 grid size-9 flex-none place-items-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.9} />
                </span>
                <p className="text-muted-foreground">
                  <b className="block text-[20px] font-[550] text-foreground">
                    {title}
                  </b>
                  {body}
                </p>
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink(
              "Hi Brightforge, I want to automate a task or add AI to my business."
            )}
            target="_blank"
            rel="noopener"
            className={`${linkClass} group w-fit gap-1.5 no-underline`}
          >
            Tell us a task to automate
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        <div
          aria-hidden="true"
          className="rounded-[20px] bg-tile-mint p-[clamp(18px,2.2cqw,32px)]"
        >
          <div className="rounded-2xl border border-border bg-card p-[clamp(16px,1.8cqw,24px)] shadow-[0_30px_60px_-40px_rgba(20,30,70,0.45)]">
            <p className="flex items-center gap-2 pb-3 text-[15px] font-[550] text-muted-foreground">
              <Plug className="size-4" strokeWidth={1.8} />
              Done for you, automatically
            </p>
            <ul>
              {tasks.map((t, i) => (
                <li
                  key={t}
                  style={{ "--s": i } as CSSProperties}
                  className="flex items-center gap-3 border-t border-border py-3.5 first:border-t-0"
                >
                  <span className="relative grid size-6 flex-none place-items-center rounded-full border border-line-strong">
                    <span className="svc-check absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
