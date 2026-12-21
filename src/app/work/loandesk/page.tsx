import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { whatsappLink } from "@/lib/site"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import {
  Container,
  H2,
  H3,
  Lead,
  Section,
  Sketch,
  SketchRow,
  Split,
  WhatsAppIcon,
} from "@/components/site/primitives"
import { WhatsAppFloat } from "@/components/site/whatsapp-float"

export const metadata: Metadata = {
  title: "LoanDesk case study",
  alternates: { canonical: "/work/loandesk" },
  description:
    "LoanDesk is a calling app and CRM for a loan team with 25 callers, built by Brightforge. Currently in pilot.",
}

const enquiryLink = whatsappLink(
  "Hi Brightforge, I saw LoanDesk and want to talk about my team."
)

const built = [
  ["An Android calling app", "Callers use their own phone and SIM."],
  ["Leads straight from Excel", "The existing sheet becomes the call list."],
  ["Call records that stay as they are", "Callers cannot edit call data."],
  ["A clear view for the manager", "Each caller's work for the day, on one screen."],
]

const team = [
  { caller: "Priya", calls: 42, spoke: 27, later: 9 },
  { caller: "Karan", calls: 38, spoke: 21, later: 12 },
  { caller: "Nisha", calls: 45, spoke: 30, later: 7 },
]

const th = "py-[13px] pr-2 text-right font-normal tabular-nums"
const td = "border-b border-border py-[13px] pr-2 text-right tabular-nums"

const step =
  "grid grid-cols-[minmax(0,5fr)_minmax(0,8fr)] items-center gap-[clamp(28px,5cqw,80px)] pb-[clamp(30px,3.4cqw,52px)] @max-[980px]:grid-cols-1"
const stepTitle = "text-[clamp(23px,2.34cqw,34px)]"
const stepStage = "rise rounded-[20px] p-[clamp(18px,3.4cqw,52px)]"

function Step({
  title,
  children,
  stage,
  tile,
}: {
  title: string
  children: React.ReactNode
  stage: React.ReactNode
  tile: string
}) {
  return (
    <div className={step}>
      <div className="flex flex-col gap-3">
        <H2 as="h3" className={stepTitle}>
          {title}
        </H2>
        <Lead className="text-muted-foreground">{children}</Lead>
      </div>
      <div className={cn(stepStage, tile)}>{stage}</div>
    </div>
  )
}

export default function LoanDeskCaseStudy() {
  return (
    <main
      id="top"
      className="@container overflow-x-clip text-[16px] leading-[1.55]"
    >
      <div className="p-[clamp(8px,1.1cqw,16px)]">
        <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)] pb-[240px]">
          <Header />
          <Container>
            <div className="flex flex-col items-start gap-6 pt-[clamp(30px,5.58cqw,80px)] pb-[clamp(35px,4.08cqw,60px)]">
              <Badge className="bg-[#efe6ff] text-[#5a36a8]">In pilot</Badge>
              <h1 className="text-[clamp(47px,7.8cqw,115px)] leading-[1.02] font-[320] tracking-[-0.048em]">
                LoanDesk
              </h1>
              <Lead className="max-w-[600px] text-muted-foreground">
                A calling app and CRM for a loan team with 25 callers.
              </Lead>
            </div>
          </Container>
        </div>
      </div>

      <Container>
        <div className="relative -mt-[256px]">
          {/* Placeholder until the real screenshot is added. */}
          <div className="flex aspect-video w-full items-center justify-center rounded-[20px] bg-tile-mint p-4 text-center text-base text-muted-foreground">
            Main LoanDesk screenshot, 16:9
          </div>
        </div>
      </Container>

      <Section>
        <Split>
          <H2>The problem</H2>
          <Lead className="max-w-[30em] text-[clamp(20px,1.94cqw,27px)] leading-[1.36]">
            25 people call loan customers all day. The manager needs to know who
            was called, what was said and who must be called again, without
            chasing anyone.
          </Lead>
        </Split>
      </Section>

      <Section>
        <Split>
          <H2>What we built</H2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-10">
            {built.map(([title, text]) => (
              <li key={title} className="border-t pt-[22px] pb-8">
                <H3>{title}</H3>
                <p className="pt-1.5 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </Split>
      </Section>

      <Section>
        <H2 className="pb-[clamp(27px,3.4cqw,49px)]">How it works</H2>

        <Step
          title="1. Bring in the leads"
          tile="bg-tile-sand"
          stage={
            <Sketch>
              <SketchRow>
                <span className="font-[550]">Leads from Excel</span>
                <Badge variant="tone1">Ready</Badge>
              </SketchRow>
              {[
                ["Ramesh Iyer", "Home loan"],
                ["Pooja Nair", "Car loan"],
                ["Salim Sheikh", "Business loan"],
              ].map(([name, kind]) => (
                <SketchRow key={name}>
                  <span>{name}</span>
                  <span className="text-muted-foreground">{kind}</span>
                </SketchRow>
              ))}
              <SketchRow>
                <span className="text-muted-foreground">Sample data</span>
                <span className="rounded-full bg-primary px-[18px] py-[9px] text-primary-foreground">
                  Share with callers
                </span>
              </SketchRow>
            </Sketch>
          }
        >
          Upload the Excel sheet and share the names between callers.
        </Step>

        <Step
          title="2. Make the calls"
          tile="bg-tile-mint"
          stage={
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
          }
        >
          The caller sees who is next, calls, and marks what happened.
        </Step>

        <Step
          title="3. See the day"
          tile="bg-tile-mist"
          stage={
            <Sketch className="px-5 py-2">
              <table className="w-full table-fixed border-separate border-spacing-0 text-base leading-[1.3]">
                <caption className="sr-only">Sample team activity</caption>
                <thead className="text-[15px] text-muted-foreground">
                  <tr>
                    <th scope="col" className={cn(th, "w-[40%] pr-0 text-left")}>
                      Caller
                    </th>
                    <th scope="col" className={cn(th, "w-[20%]")}>
                      Calls
                    </th>
                    <th scope="col" className={cn(th, "w-[20%]")}>
                      Spoke to
                    </th>
                    <th scope="col" className={cn(th, "w-[20%]")}>
                      Call later
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {team.map((r) => (
                    <tr key={r.caller}>
                      <th
                        scope="row"
                        className="border-b border-border py-[13px] pr-2 text-left font-normal"
                      >
                        {r.caller}
                      </th>
                      <td className={td}>{r.calls}</td>
                      <td className={td}>{r.spoke}</td>
                      <td className={td}>{r.later}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="font-semibold">
                  <tr>
                    <th scope="row" className="py-[13px] pr-2 text-left">
                      Sample data
                    </th>
                    <td className="py-[13px] pr-2 text-right tabular-nums">125</td>
                    <td className="py-[13px] pr-2 text-right tabular-nums">78</td>
                    <td className="py-[13px] pr-2 text-right tabular-nums">28</td>
                  </tr>
                </tfoot>
              </table>
            </Sketch>
          }
        >
          The manager sees the calls made and who needs a second call.
        </Step>

        <p className="text-base text-muted-foreground">
          Screens are sketches with sample data until the real screenshots are
          added.
        </p>
      </Section>

      <Section className="pt-[clamp(49px,5.44cqw,82px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-[18px]">
          <div className="flex min-h-[280px] flex-col justify-between gap-[30px] rounded-[20px] bg-tile-sand p-[clamp(24px,3cqw,44px)]">
            <H3 as="h2">Current status</H3>
            <p className="text-[clamp(23px,2.29cqw,33px)] leading-[1.18] tracking-[-0.03em]">
              In pilot with the loan team.
            </p>
          </div>
          {/* Fill in once the pilot has results. */}
          <div className="flex min-h-[280px] flex-col justify-between gap-[30px] rounded-[20px] border-[1.5px] border-dashed border-input p-[clamp(24px,3cqw,44px)]">
            <H3 as="h2">Results</H3>
            <Lead className="text-muted-foreground">
              [RESULTS GO HERE AFTER THE PILOT]
            </Lead>
          </div>
        </div>
      </Section>

      <div className="p-[clamp(8px,1.1cqw,16px)] pt-[clamp(57px,6.8cqw,101px)]">
        <div className="panel-dark rounded-[clamp(16px,1.6cqw,24px)]">
          <Container className="flex flex-col items-start gap-6 pt-[clamp(30px,5.58cqw,80px)]">
            <H2>Have a team that calls all day?</H2>
            <Lead className="text-muted-foreground">
              Tell us how they work today.
            </Lead>
            <a
              href={enquiryLink}
              target="_blank"
              rel="noopener"
              className={buttonVariants()}
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
            </a>
          </Container>
          <Footer />
        </div>
      </div>

      <WhatsAppFloat href={enquiryLink} />
    </main>
  )
}
