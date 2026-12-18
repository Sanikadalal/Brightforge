import { H2, H3, Section } from "./primitives"

export function Founder() {
  return (
    <Section>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] items-end gap-[clamp(28px,5cqw,80px)]">
        {/* Placeholder until a real photo is added. */}
        <div className="flex aspect-square w-full items-center justify-center rounded-[28px] bg-tile-mint p-4 text-center text-base text-muted-foreground">
          Photo of Sanika
        </div>
        <div className="flex flex-col gap-[clamp(32px,5cqw,80px)]">
          <H3 as="h2">Who you&apos;ll talk to</H3>
          <H2 as="p">
            “You speak directly to the person building your software.”
          </H2>
          <div>
            <H3 as="p">Sanika Dalal</H3>
            <p>Founder</p>
            <p className="pt-2.5 text-muted-foreground">
              Based in Bengaluru, working with clients in India, the UAE and
              worldwide.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
