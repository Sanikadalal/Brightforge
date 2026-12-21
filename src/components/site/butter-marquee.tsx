const items = [
  "Real estate",
  "Loan & calling teams",
  "CA & accounting firms",
  "Clinics",
  "Coaching institutes",
  "Builders & interiors",
  "Shops & showrooms",
  "India & UAE",
]

export function ButterMarquee() {
  return (
    <div className="overflow-hidden border-y border-black/8 bg-white py-5">
      <div className="marquee-track flex items-center gap-12 whitespace-nowrap">
        {[...items, ...items, ...items].map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="text-[15px] font-medium tracking-[-0.01em] text-[#737373]"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
