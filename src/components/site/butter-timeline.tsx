import Image from "next/image"
import { ArrowUpRight, Bot, Layers, Zap } from "lucide-react"

export function ButterTimeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-24 px-4 pt-6 pb-20 sm:px-6 sm:pt-10 sm:pb-28"
    >
      <div className="mx-auto max-w-[1280px] space-y-4">
        {/* Main Hero-Matched Wide Editorial Showcase */}
        <div className="group relative overflow-hidden rounded-[32px] border border-black/8 bg-white shadow-[0_32px_80px_-42px_rgb(0_0_0/0.18)]">
          <div className="relative aspect-[16/9] max-h-[500px] w-full overflow-hidden sm:aspect-[21/9]">
            <Image
              src="/images/automation-pipeline-3d.jpg"
              alt="Clean 3D modular workflow automation sculpture representing Brightforge software"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/18 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 font-mono text-[11px] text-white backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-emerald-300" />
                  Bengaluru · India &amp; Worldwide
                </span>
                <a
                  href="#ways"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/92 px-4 text-[13px] font-medium text-[#141414] backdrop-blur-md transition-colors hover:bg-white"
                >
                  Explore capabilities
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-[580px]">
                  <h2 className="text-[clamp(26px,3.6vw,46px)] leading-[1.05] font-medium tracking-[-0.035em] text-white">
                    Calm, custom software built around how your team actually
                    works.
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Fixed price in writing",
                    "Weekly live demo",
                    "100% code yours",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/20 bg-black/30 px-3.5 py-1.5 font-mono text-[11px] text-white/90 backdrop-blur-md"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Calm Balanced Bento Cards directly underneath */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card 1: AI Software */}
          <a
            href="#ways"
            className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 bg-[#111111] p-6 text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-7"
          >
            <Image
              src="/images/ai-core-3d.jpg"
              alt="3D translucent neural glass sphere"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/45 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-md">
                <Bot className="size-4 text-white" />
              </span>
              <ArrowUpRight className="size-4 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </div>

            <div className="relative z-10">
              <p className="font-mono text-[11px] text-emerald-300">
                AI Software
              </p>
              <h3 className="mt-1.5 text-[21px] leading-[1.2] font-medium tracking-[-0.02em]">
                24/7 WhatsApp agents &amp; document AI.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-white/70">
                Qualifies leads, reads PDFs, and replies instantly while your
                team focuses on closing.
              </p>
            </div>
          </a>

          {/* Card 2: Custom CRMs & Portals */}
          <a
            href="#ways"
            className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 bg-[#f3f3f3] p-6 text-[#141414] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-7"
          >
            <Image
              src="/images/crm-mockup-3d.jpg"
              alt="3D translucent glass CRM interface"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/25" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-xl border border-black/10 bg-white/80 backdrop-blur-md">
                <Layers className="size-4 text-[#141414]" />
              </span>
              <ArrowUpRight className="size-4 text-[#737373] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141414]" />
            </div>

            <div className="relative z-10">
              <p className="font-mono text-[11px] text-[#525252]">
                Custom CRMs &amp; Apps
              </p>
              <h3 className="mt-1.5 text-[21px] leading-[1.2] font-medium tracking-[-0.02em]">
                Built for real estate, loans, CA &amp; coaching.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#595959]">
                Replace scattered spreadsheets with one clean workspace every
                person actually enjoys using.
              </p>
            </div>
          </a>

          {/* Card 3: Automation & Speed */}
          <a
            href="#contact"
            className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 bg-white p-6 text-[#141414] shadow-[0_14px_40px_-28px_rgb(0_0_0/0.14)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-xl bg-[#141414] text-white">
                <Zap className="size-4" />
              </span>
              <ArrowUpRight className="size-4 text-[#737373] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141414]" />
            </div>

            <div>
              <p className="text-[clamp(40px,4vw,54px)] leading-none font-medium tracking-[-0.05em] text-[#141414]">
                2–6<span className="ml-1 text-[20px] font-normal tracking-normal text-[#737373]">wks</span>
              </p>
              <h3 className="mt-3 text-[20px] leading-[1.2] font-medium tracking-[-0.02em]">
                Idea to live software, fast.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#595959]">
                Work directly with the engineer building your product—no
                account managers, no bloated timelines.
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
