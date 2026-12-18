import type { Metadata } from "next"
import { Hanken_Grotesk } from "next/font/google"
import "./globals.css"
import { site } from "@/lib/site"

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
