import Image from "next/image"

export function ButterEditorial() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1280px] space-y-24 sm:space-y-32">
        {/* Alternating Block 1: Text left, crisp B&W 3D visual right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-[520px]">
            <h2 className="text-[clamp(30px,3.8vw,52px)] leading-[1.04] font-medium tracking-[-0.038em] text-[#141414]">
              One clean system. Zero spreadsheet chaos.
            </h2>
            <p className="mt-5 text-[17px] leading-[1.6] text-[#5c5c5c]">
              Most agencies force your business into rigid templates. We map
              how your team actually communicates — WhatsApp messages, phone
              calls, documents, and approvals — and engineer a modular tool
              that fits on day one.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-6">
              <div>
                <p className="text-[28px] font-medium tracking-[-0.03em] text-[#141414]">
                  Fixed
                </p>
                <p className="mt-1 text-[14px] text-[#666666]">
                  Scope and price agreed in writing before code starts.
                </p>
              </div>
              <div>
                <p className="text-[28px] font-medium tracking-[-0.03em] text-[#141414]">
                  Weekly
                </p>
                <p className="mt-1 text-[14px] text-[#666666]">
                  Working product demo you can click through every week.
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-black/8 bg-[#ececec]">
            <Image
              src="/images/feature-mono-system.jpg"
              alt="Modular monochrome architectural timeline blocks"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Alternating Block 2: Crisp B&W 3D visual left, text right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-[28px] border border-black/8 bg-[#ececec] lg:order-1">
            <Image
              src="/images/feature-mono-automation.jpg"
              alt="Precision matte black anodized aluminum dial and brushed chrome switches"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>

          <div className="order-1 max-w-[520px] lg:order-2 lg:justify-self-end">
            <h2 className="text-[clamp(30px,3.8vw,52px)] leading-[1.04] font-medium tracking-[-0.038em] text-[#141414]">
              Automate the repeat work. Keep humans on decisions.
            </h2>
            <p className="mt-5 text-[17px] leading-[1.6] text-[#5c5c5c]">
              Stop losing hours copying data between WhatsApp, Excel, email, and
              billing tools. We wire precision automations and custom AI
              assistants directly into your stack so leads get instant replies
              and nothing slips through the cracks.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "WhatsApp capture",
                "Auto follow-ups",
                "PDF summaries",
                "AI lead routing",
                "Owner reports",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-[14px] font-medium text-[#141414]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
