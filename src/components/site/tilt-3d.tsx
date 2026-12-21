"use client"

import { useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type Tilt3DProps = {
  children: ReactNode
  className?: string
  intensity?: number
}

/** Smooth hardware-accelerated 3D pointer tilt with subtle specular sheen. */
export function Tilt3D({ children, className, intensity = 7 }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState({
    transform: "perspective(1100px) rotateX(0deg) rotateY(0deg)",
    glowX: 50,
    glowY: 50,
    active: false,
  })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateY = (x - 0.5) * intensity * 2
    const rotateX = (0.5 - y) * intensity * 2
    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`,
      glowX: Math.round(x * 100),
      glowY: Math.round(y * 100),
      active: true,
    })
  }

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      glowX: 50,
      glowY: 50,
      active: false,
    })
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("relative will-change-transform", className)}
      style={{
        transform: style.transform,
        transition: style.active
          ? "transform 110ms ease-out"
          : "transform 480ms cubic-bezier(0.2, 0.7, 0.2, 1)",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: style.active ? 1 : 0,
          background: `radial-gradient(circle at ${style.glowX}% ${style.glowY}%, rgb(255 255 255 / 0.16), transparent 52%)`,
        }}
      />
    </div>
  )
}
