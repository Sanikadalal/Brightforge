import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  H2,
  H3,
  Lead,
  Section,
  Sketch,
  SketchRow,
  linkClass,
} from "./primitives"

const tile =
  "flex min-w-0 flex-col gap-7 rounded-[20px] p-[clamp(22px,2.5cqw,36px)]"

export function Work() {
  return (
    <Section id="work">
      <H2 className="pb-[clamp(26px,2.88cqw,42px)]">Our work</H2>

      <article className="rise grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-[clamp(28px,5cqw,76px)] rounded-[20px] bg-tile-mint p-[clamp(22px,4.4cqw,68px)] @max-[980px]:grid-cols-1">
        <div className="flex flex-col items-start gap-[18px]">
          <Badge variant="tone2">In pilot</Badge>
          <h3 className="text-[clamp(30px,3.59cqw,51px)] leading-none font-[350] tracking-[-0.045em]">
            LoanDesk
          </h3>
          <Lead className="text-[#4b5670]">
            A calling app and CRM for a loan team with 25 callers.
          </Lead>
          <Link href="/work/loandesk" className={linkClass}>
            Read the case study
          </Link>
        </div>
        <Sketch>
          <div className="flex flex-wrap items-center justify-between gap-3.5 px-5 py-[22px]">
            <div>
              <p className="text-muted-foreground">On call, 02:14</p>
              <p className="text-2xl leading-[1.3] font-semibold">
                Ramesh Iyer
              </p>
              <p className="text-muted-foreground">Home loan, ₹35 lakh</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="tone1">Interested</Badge>
              <Badge variant="tone2">Call later</Badge>
              <Badge variant="tone0">Not now</Badge>
            </div>
          </div>
          {[
            ["Pooja Nair", "Next, 11:20"],
            ["Salim Sheikh", "11:35"],
            ["Kavya Rao", "12:00"],
          ].map(([name, time]) => (
            <SketchRow key={name}>
              <span>{name}</span>
              <span className="text-muted-foreground">{time}</span>
            </SketchRow>
          ))}
        </Sketch>
      </article>

      <div className="mt-5 grid grid-cols-3 gap-5 @max-[980px]:grid-cols-1">
        <article className={cn(tile, "bg-tile-sand")}>
          <div className="flex flex-col gap-2">
            <H3>practiseOS</H3>
            <p className="text-muted-foreground">
              Our own product for CA firms. Collects documents on WhatsApp and
              tracks GST, TDS and ITR deadlines.
            </p>
          </div>
          <div className="mt-auto">
            <Sketch>
              {[
                ["Mehta Traders", "GST filed", "tone1"],
                ["Asha Foods", "GST in 3 days", "tone2"],
                ["R. K. Motors", "TDS in 5 days", "tone2"],
                ["Dr. Leena Shah", "ITR filed", "tone1"],
              ].map(([name, status, tone]) => (
                <SketchRow key={name}>
                  <span>{name}</span>
                  <Badge variant={tone as "tone1" | "tone2"}>{status}</Badge>
                </SketchRow>
              ))}
            </Sketch>
          </div>
        </article>

        <article className={cn(tile, "bg-tile-mist")}>
          <div className="flex flex-col gap-2">
            <H3>LaunchReel</H3>
            <p className="text-muted-foreground">Our own Mac video editor.</p>
          </div>
          <div className="mt-auto">
            <Sketch
              className="p-4"
              role="img"
              aria-label="Sketch of a video editor timeline"
            >
              <div className="h-[122px] rounded-[9px] bg-tint-0" />
              <div className="grid grid-cols-[3fr_5fr_2fr] gap-[5px] pt-3">
                <span className="h-[26px] rounded-md bg-tint-1" />
                <span className="h-[26px] rounded-md bg-tint-2" />
                <span className="h-[26px] rounded-md bg-tint-1" />
              </div>
              <div className="mt-1.5 h-3.5 rounded-[5px] bg-secondary" />
            </Sketch>
          </div>
        </article>

        <article className={cn(tile, "bg-tile-moss")}>
          <div className="flex flex-col gap-2">
            <Badge variant="tone2" className="mb-1.5 self-start">
              Invite-only
            </Badge>
            <H3>Slates</H3>
            <p className="text-muted-foreground">
              Our own workspace for people and their AI agents.
            </p>
          </div>
          <div className="mt-auto">
            <Sketch className="grid gap-2.5 p-4">
              <div className="rounded-[9px] bg-tint-2 px-4 py-3.5 text-ink-2">
                <b className="font-semibold">Today</b>
                <br />
                Send the quote. Review the draft.
              </div>
              <div className="rounded-[9px] bg-tint-1 px-4 py-3.5 text-ink-1">
                <b className="font-semibold">Your agent</b>
                <br />
                Finished 2 tasks. 1 needs your OK.
              </div>
            </Sketch>
          </div>
        </article>
      </div>

      <p className="pt-[22px] text-base text-muted-foreground">
        Project screens are sketches with sample data until the real
        screenshots are added.
      </p>
    </Section>
  )
}
