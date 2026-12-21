"use client"

import { useEffect, useState, useTransition } from "react"
import { sendReview } from "@/app/actions/review"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { H2, Section, Split } from "./primitives"

type State = "ask" | "form" | "thanks"

const field = "flex min-w-0 flex-col gap-2"
const card =
  "rounded-[22px] border border-border ring-0 p-[clamp(20px,2.4cqw,32px)]"

/**
 * `hasReviews`: published reviews are shown elsewhere, so the "collecting
 * reviews" intro is hidden and the form opens from the `#reviews` link.
 */
export function Reviews({ hasReviews = false }: { hasReviews?: boolean }) {
  const [state, setState] = useState<State>("ask")
  const [rating, setRating] = useState(0)
  const [error, setError] = useState("")
  const [pending, start] = useTransition()

  useEffect(() => {
    if (!hasReviews) return
    const open = () => {
      if (location.hash === "#reviews") setState("form")
    }
    open()
    window.addEventListener("hashchange", open)
    return () => window.removeEventListener("hashchange", open)
  }, [hasReviews])

  const close = () => {
    setState("ask")
    // Clear the hash so the link can be used again.
    if (hasReviews) history.replaceState(null, "", location.pathname)
  }

  if (hasReviews && state === "ask") return <div id="reviews" />

  return (
    <Section id="reviews">
      <Split>
        <H2>{hasReviews ? "Write a review" : "Client reviews"}</H2>
        <div>
          {!hasReviews && (
            <p className="pb-[26px] text-[clamp(20px,1.94cqw,27px)] leading-[1.3]">
              We&apos;re collecting reviews from our first clients
            </p>
          )}

          {state === "ask" && (
            <Button onClick={() => setState("form")}>
              Worked with us? Write a review
            </Button>
          )}

          {state === "form" && (
            <Card className={`mt-7 ${card}`}>
              <form
                className="flex flex-col gap-[22px]"
                onSubmit={(e) => {
                  e.preventDefault()
                  const data = new FormData(e.currentTarget)
                  data.set("rating", String(rating))
                  setError("")
                  start(async () => {
                    const result = await sendReview(data)
                    if (result.ok) setState("thanks")
                    else setError(result.error)
                  })
                }}
              >
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-2 gap-x-[18px] gap-y-[22px] @max-[700px]:grid-cols-1">
                  <div className={field}>
                    <Label htmlFor="r-name">Your name</Label>
                    <Input id="r-name" name="name" autoComplete="name" required />
                  </div>
                  <div className={field}>
                    <Label htmlFor="r-biz">Your business</Label>
                    <Input
                      id="r-biz"
                      name="business"
                      autoComplete="organization"
                      required
                    />
                  </div>
                </div>
                <div className={field}>
                  <Label htmlFor="r-what">What did we build for you?</Label>
                  <Input id="r-what" name="built" />
                </div>
                <div className={field}>
                  <span className="font-medium">
                    Your rating: {rating ? `${rating} out of 5` : "tap a star"}
                  </span>
                  <div role="group" aria-label="Star rating" className="-ml-2.5 flex">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
                        aria-pressed={rating === n}
                        onClick={() => setRating(n)}
                        className="flex size-12 items-center justify-center"
                      >
                        <Star
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-[30px] stroke-foreground"
                          fill={n <= rating ? "#c9a27e" : "#ffffff"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className={field}>
                  <Label htmlFor="r-text">Your review</Label>
                  <Textarea id="r-text" name="review" required />
                </div>
                <label className="flex min-h-12 items-center gap-3">
                  <input
                    type="checkbox"
                    name="publish"
                    className="m-0 size-5 flex-none accent-[#2f5bff]"
                  />
                  <span className="pt-0.5">
                    You can publish this review on your website.
                  </span>
                </label>
                {error && (
                  <p role="alert" className="text-[#8a3b2a]">
                    {error}
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <Button type="submit" disabled={pending}>
                    {pending ? "Sending…" : "Send review"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={close}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {state === "thanks" && (
            <Card role="status" className={`p-6 ${card}`}>
              Thank you. We&apos;ll read it and publish it only if you said yes.
            </Card>
          )}
        </div>
      </Split>
    </Section>
  )
}
