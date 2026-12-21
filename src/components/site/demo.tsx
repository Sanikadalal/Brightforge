"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { demoSteps } from "@/lib/site-data"
import { Bubble, Container, H2, H3, Lead } from "./primitives"

const row =
  "flex items-center gap-4 rounded-[14px] border border-border px-5 py-4 leading-[1.3] @max-[700px]:flex-wrap @max-[700px]:gap-x-3 @max-[700px]:gap-y-0.5"
const rowOn = "border-tint-1 bg-tint-1"
const dim = "text-muted-foreground"

const record = [
  ["Looking for", "3 BHK, Baner"],
  ["Budget", "₹1.4 crore"],
  ["Came from", "WhatsApp"],
  ["Wants to visit", "Saturday"],
  ["Phone", "98220 XXXXX"],
  ["Assigned to", "Nobody yet"],
]

const team = [
  ["Sana Khan", 3, 2, 0],
  ["Arjun Rao", 4, 3, 1],
  ["Vivek Nair", 6, 2, 2],
]

export function Demo() {
  const [step, setStep] = useState(0)
  const last = step === demoSteps.length - 1

  return (
    <div className="p-[clamp(8px,1.1cqw,16px)] pt-[clamp(57px,6.8cqw,101px)]">
      <section
        id="demo"
        className="panel-dark rounded-[clamp(16px,1.6cqw,24px)] pt-[clamp(38px,4.49cqw,68px)] pb-[clamp(16px,2.72cqw,38px)]"
      >
        <Container>
          <H2 className="max-w-[15em]">
            Watch one enquiry move through your business.
          </H2>
          <Lead className="max-w-[34em] pt-[18px] text-muted-foreground">
            Custom CRMs are our speciality. This is how one works for a
            property business.
          </Lead>

          <div className="mt-[clamp(26px,2.88cqw,42px)] grid grid-cols-5 gap-2 @max-[700px]:gap-[5px]">
            {demoSteps.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-current={i === step ? "step" : undefined}
                onClick={() => setStep(i)}
                className={cn(
                  "min-h-[76px] border-t-2 border-[#4a6458] pt-4 pr-3.5 pb-2.5 text-left text-[18px] leading-[1.3] text-[#a9bbb0] transition-colors duration-300 hover:text-white @max-[700px]:min-h-12 @max-[700px]:py-3 @max-[700px]:pr-0 @max-[700px]:text-center",
                  i < step && "border-[#dce8dd] text-[#d5e0d8]",
                  i === step && "border-[#dce8dd] font-semibold text-white"
                )}
              >
                <span>{i + 1}. </span>
                <span className="@max-[700px]:sr-only">{label}</span>
              </button>
            ))}
          </div>

          {/* The demo screen always uses the light scheme, like a real app window. */}
          <div className="theme-light mt-[22px] overflow-hidden rounded-[22px] bg-card text-foreground">
            <div
              aria-live="polite"
              className="mx-auto flex min-h-[440px] max-w-[820px] flex-col justify-center px-6 py-[38px] @max-[700px]:min-h-[450px] @max-[700px]:px-4 @max-[700px]:py-7"
            >
              <div key={step} className="animate-soft">
                {step === 0 && (
                  <div className="flex flex-col gap-3.5">
                    <p className={dim}>Neha Kulkarni, 10:42 am</p>
                    <Bubble>
                      Hi, is the 3 BHK in Baner still available? Our budget is
                      around ₹1.4 crore. Can we visit this Saturday?
                    </Bubble>
                    <Bubble me>
                      Thanks, Neha. We have your details. Someone from our team
                      will call you today.
                    </Bubble>
                    <p className={cn(dim, "self-end")}>
                      Automatic reply, 10:42 am
                    </p>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5">
                      <H3>Neha Kulkarni</H3>
                      <Badge variant="tone2" className="min-h-8 px-[13px]">
                        New
                      </Badge>
                    </div>
                    <dl className="grid grid-cols-2 gap-x-9 @max-[700px]:gap-x-4">
                      {record.map(([k, v]) => (
                        <div key={k} className="border-t border-border py-3.5">
                          <dt className={cn(dim, "text-base")}>{k}</dt>
                          <dd className="text-xl leading-[1.3] font-[550] @max-[700px]:text-[17px]">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {step === 2 && (
                  <div className="flex flex-col gap-2.5">
                    <p className={cn(dim, "pb-2")}>
                      Rule: give new leads to the person with the fewest open
                      leads.
                    </p>
                    <div className={row}>
                      <strong className="flex-1 font-semibold">Arjun Rao</strong>
                      <span className={dim}>4 open leads</span>
                    </div>
                    <div className={cn(row, rowOn)}>
                      <strong className="flex-1 font-bold">Sana Khan</strong>
                      <span>2 open leads, now 3</span>
                    </div>
                    <div className={row}>
                      <strong className="flex-1 font-semibold">Vivek Nair</strong>
                      <span className={dim}>6 open leads</span>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="flex flex-col gap-2.5">
                    <p className={cn(dim, "pb-2")}>Sana&apos;s list for today</p>
                    <div className={cn(row, rowOn)}>
                      <span className="w-[92px]">12:00 pm</span>
                      <strong className="flex-1 font-bold">
                        Call Neha Kulkarni
                      </strong>
                      <span>Due now</span>
                    </div>
                    <div className={row}>
                      <span className={cn(dim, "w-[92px]")}>3:30 pm</span>
                      <span className="flex-1">
                        Send floor plan to Imran Shaikh
                      </span>
                    </div>
                    <div className={row}>
                      <span className={cn(dim, "w-[92px]")}>5:00 pm</span>
                      <span className="flex-1">
                        Confirm visit with Leela Menon
                      </span>
                    </div>
                    <div className="pt-3.5">
                      <Button size="md" onClick={() => setStep(step + 1)}>
                        Mark the call as done
                      </Button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="flex flex-col gap-[22px]">
                    <table className="w-full table-fixed border-separate border-spacing-0 leading-[1.3] tabular-nums @max-[700px]:text-base">
                      <caption className="sr-only">Team activity today</caption>
                      <thead>
                        <tr className="text-base text-muted-foreground @max-[700px]:text-[15px]">
                          <th scope="col" className="w-[34%] border-b border-border py-[13px] pr-2 text-left align-bottom font-normal">
                            Today
                          </th>
                          <th scope="col" className="w-[22%] border-b border-border py-[13px] pr-2 text-right align-bottom font-normal">
                            Open leads
                          </th>
                          <th scope="col" className="w-[21%] border-b border-border py-[13px] pr-2 text-right align-bottom font-normal">
                            Calls done
                          </th>
                          <th scope="col" className="w-[22%] border-b border-border py-[13px] pr-2 text-right align-bottom font-normal">
                            Still due
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {team.map(([name, open, done, due]) => (
                          <tr key={name}>
                            <th scope="row" className="border-b border-border py-[13px] pr-2 text-left font-normal">
                              {name}
                            </th>
                            {[open, done, due].map((n, i) => (
                              <td key={i} className="border-b border-border py-[13px] pr-2 text-right">
                                {n}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="font-semibold">
                        <tr>
                          <th scope="row" className="py-[13px] pr-2 text-left font-semibold">
                            Whole team
                          </th>
                          <td className="py-[13px] pr-2 text-right">13</td>
                          <td className="py-[13px] pr-2 text-right">7</td>
                          <td className="py-[13px] pr-2 text-right">3</td>
                        </tr>
                      </tfoot>
                    </table>
                    <div className={cn(row, rowOn)}>
                      <strong className="flex-1 font-bold">Neha Kulkarni</strong>
                      <span>Visit booked for Saturday</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-border px-[22px] py-4 @max-[700px]:px-4 @max-[700px]:py-3.5">
              <span className={cn(dim, "mr-auto @max-[700px]:w-full")}>
                {demoSteps[step]}. Sample data
              </span>
              <Button
                variant="outline"
                size="md"
                disabled={step === 0}
                onClick={() => setStep(Math.max(0, step - 1))}
              >
                Back
              </Button>
              <Button
                size="md"
                className="@max-[700px]:flex-1"
                onClick={() => setStep(last ? 0 : step + 1)}
              >
                {last ? "Start again" : "Next step"}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
