"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Enquiry = { business: string; setBusiness: (value: string) => void }

const EnquiryContext = createContext<Enquiry | null>(null)

/** Lets the industry cards pre-fill the business in the contact form. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [business, setBusiness] = useState("")
  return (
    <EnquiryContext.Provider value={{ business, setBusiness }}>
      {children}
    </EnquiryContext.Provider>
  )
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider")
  return ctx
}
