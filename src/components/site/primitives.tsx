import * as React from "react"
import { MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

// Sizes below use `cqw`: the page root is a size container, so type and
// spacing scale with the page width rather than the viewport.

export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1180px] px-[clamp(20px,3.4cqw,48px)]",
        className
      )}
      {...props}
    />
  )
}

export function Section({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "mx-auto w-full max-w-[1180px] px-[clamp(20px,3.4cqw,48px)] pt-[clamp(57px,6.8cqw,101px)]",
        className
      )}
      {...props}
    />
  )
}

type HeadingProps = React.ComponentProps<"h2"> & {
  /** Render another tag when the visual style and document outline differ. */
  as?: "h2" | "h3" | "p"
}

export function H2({ as: Tag = "h2", className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-[clamp(28px,3.51cqw,50px)] leading-[1.06] font-[350] tracking-[-0.035em] text-balance",
        className
      )}
      {...props}
    />
  )
}

export function H3({ as: Tag = "h3", className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-[clamp(20px,1.67cqw,24px)] leading-[1.2] font-[550] tracking-[-0.012em]",
        className
      )}
      {...props}
    />
  )
}

/** Larger body copy used under headings and inside panels. */
export function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-[clamp(18px,1.47cqw,21px)] leading-[1.5]", className)}
      {...props}
    />
  )
}

/** Rounded card that sketches a piece of product UI with sample data. */
export function Sketch({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] border border-border bg-card text-base leading-[1.4] text-foreground",
        className
      )}
      {...props}
    />
  )
}

export function SketchRow({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-t border-border px-[18px] py-[13px] first:border-t-0",
        className
      )}
      {...props}
    />
  )
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <MessageCircle
      aria-hidden="true"
      strokeWidth={1.8}
      className={className}
    />
  )
}

/** Underlined text link with a soft underline that darkens on hover. */
export const linkClass =
  "inline-flex min-h-11 items-center font-[550] underline decoration-line-strong decoration-1 underline-offset-[6px] hover:decoration-current"

/** Chat bubble. `me` is the reply from the business. */
export function Bubble({
  me,
  className,
  ...props
}: React.ComponentProps<"p"> & { me?: boolean }) {
  return (
    <p
      className={cn(
        "max-w-[470px] rounded-[18px] rounded-bl-[5px] bg-bubble px-5 py-[15px] text-[19px] leading-[1.4]",
        me &&
          "self-end rounded-br-[5px] rounded-bl-[18px] bg-primary text-primary-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Two-column split: narrow heading column, wide content column. */
export function Split({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,5fr)_minmax(0,8fr)] items-start gap-[clamp(28px,5cqw,80px)] @max-[980px]:grid-cols-1",
        className
      )}
      {...props}
    />
  )
}
