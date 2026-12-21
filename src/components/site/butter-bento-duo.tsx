import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export function ButterBentoDuo() {
  return (
    <section id="work" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Dark vibrant studio showcase */}
          <a
            href="#contact"
            className="butter-card-hover group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[32px] border border-white/10 bg-[#141414] p-7 text-white sm:p-10"
          >
            <Image
              src="/images/spotlight-dark-ui.jpg"
              alt="Frosted dark interface cards built by Brightforge"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[13px] font-medium backdrop-blur-md">
                Direct to builder
              </span>
              <span className="grid size-10 place-items-center rounded-full bg-white text-[#141414] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="size-4" />
              </span>
            </div>

            <div className="relative z-10 max-w-[460px]">
              <h3 className="text-[clamp(26px,2.8vw,40px)] leading-[1.08] font-medium tracking-[-0.03em]">
                We build our own products too.
              </h3>
              <p className="mt-3 text-[16px] leading-[1.5] text-white/75">
                A CA firm workspace, a Mac video editor, and an AI agent
                platform — built in-house by the exact same engineers who build
                your software.
              </p>
            </div>
          </a>

          {/* Card 2: Crisp light monochrome editorial card */}
          <a
            href="#gallery"
            className="butter-card-hover group relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[32px] border border-black/10 bg-white p-7 text-[#141414] sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-black/10 bg-[#f5f5f5] px-3.5 py-1 text-[13px] font-medium">
                100% code ownership
              </span>
              <span className="grid size-10 place-items-center rounded-full bg-[#141414] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="size-4" />
              </span>
            </div>

            <div className="my-8 grid grid-cols-3 gap-3">
              {[
                ["01", "Scope", "Written quote"],
                ["02", "Build", "Weekly demo"],
                ["03", "Ship", "You own code"],
              ].map(([num, title, note]) => (
                <div
                  key={num}
                  className="rounded-2xl border border-black/8 bg-[#f7f7f7] p-4"
                >
                  <p className="font-mono text-[11px] text-[#737373]">{num}</p>
                  <p className="mt-4 text-[18px] font-medium tracking-[-0.02em]">
                    {title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#666666]">{note}</p>
                </div>
              ))}
            </div>

            <div className="max-w-[460px]">
              <h3 className="text-[clamp(26px,2.8vw,40px)] leading-[1.08] font-medium tracking-[-0.03em]">
                No account managers. No mystery retainers.
              </h3>
              <p className="mt-3 text-[16px] leading-[1.5] text-[#5c5c5c]">
                Talk straight to the founder and builder from first call to
                launch day — across India, the UAE, and remote teams worldwide.
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
