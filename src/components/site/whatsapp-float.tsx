import { defaultWhatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "./primitives"

/** Round button on desktop, full-width bar pinned to the bottom on phones. */
export function WhatsAppFloat({ href = defaultWhatsappLink }: { href?: string }) {
  return (
    <div className="pointer-events-none sticky bottom-[26px] z-20 mt-[-88px] mb-[26px] flex h-[62px] justify-end px-[30px] @max-[700px]:pointer-events-auto @max-[700px]:bottom-0 @max-[700px]:m-0 @max-[700px]:h-auto @max-[700px]:border-t @max-[700px]:bg-background @max-[700px]:px-3.5 @max-[700px]:py-2.5">
      <a
        href={href}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="pointer-events-auto flex size-[62px] items-center justify-center gap-2.5 rounded-full bg-[#25d366] font-semibold text-[#16281f] shadow-[0_10px_26px_-10px_rgba(20,40,30,0.6)] transition-transform hover:scale-[1.06] @max-[700px]:h-[54px] @max-[700px]:w-full @max-[700px]:shadow-none @max-[700px]:hover:scale-100"
      >
        <WhatsAppIcon className="size-6" />
        <span className="hidden @max-[700px]:inline">Chat on WhatsApp</span>
      </a>
    </div>
  )
}
