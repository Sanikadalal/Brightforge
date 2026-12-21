import { ImageResponse } from "next/og"
import { site } from "@/lib/site"

export const alt = `${site.name}, a software agency in Bengaluru`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b1224",
          color: "#f1f4ff",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: -1 }}>{site.name}</div>
        <div style={{ fontSize: 92, lineHeight: 1.04, letterSpacing: -3 }}>
          We build the software your business runs on.
        </div>
        <div style={{ fontSize: 32, color: "#9fabc9" }}>
          Custom CRMs, websites, apps and automation
        </div>
      </div>
    ),
    size
  )
}
