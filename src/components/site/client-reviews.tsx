import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ClientReview } from "@/lib/site-data"
import { H2, Section } from "./primitives"

const tiles = ["bg-tile-mint", "bg-tile-sand", "bg-tile-mist"]

/** Published reviews. Renders nothing until there is at least one. */
export function ClientReviews({ reviews }: { reviews: ClientReview[] }) {
  if (reviews.length === 0) return null

  return (
    <Section className="pb-[90px] pt-[90px]">
      <div className="flex flex-wrap items-center justify-between gap-5 pb-11">
        <H2>Client reviews</H2>
        <a
          href="#reviews"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          Worked with us? Write a review
        </a>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-[18px]">
        {reviews.map((r, i) => (
          <li
            key={r.name}
            className={cn(
              "flex min-h-[330px] flex-col justify-between gap-[34px] rounded-[20px] p-[30px]",
              tiles[i % tiles.length]
            )}
          >
            <blockquote className="min-h-[130px] rounded-[14px] bg-card/70 px-5 py-[18px]">
              {r.quote}
            </blockquote>
            <div>
              <p className="font-[550]">{r.name}</p>
              <p className="text-muted-foreground">{r.business}</p>
              <p className="text-muted-foreground">{r.project}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
