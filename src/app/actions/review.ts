"use server"

export type ReviewResult = { ok: true } | { ok: false; error: string }

const text = (data: FormData, key: string, max: number) =>
  String(data.get(key) ?? "")
    .trim()
    .slice(0, max)

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function sendReview(data: FormData): Promise<ReviewResult> {
  // Hidden field that real visitors never fill in.
  if (text(data, "website", 200)) return { ok: true }

  const name = text(data, "name", 120)
  const business = text(data, "business", 160)
  const built = text(data, "built", 300)
  const review = text(data, "review", 4000)
  const rating = Number(data.get("rating")) || 0
  const publish = data.get("publish") === "on"

  if (!name || !business || !review) {
    return { ok: false, error: "Please fill in your name, business and review." }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.REVIEWS_TO_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL
  const from = process.env.REVIEWS_FROM_EMAIL || "Brightforge <onboarding@resend.dev>"
  if (!apiKey || !to) {
    console.error("Review not sent: set RESEND_API_KEY and REVIEWS_TO_EMAIL.")
    return { ok: false, error: "Reviews are not set up yet. Please try again later." }
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Business", business],
    ["Built for them", built || "-"],
    ["Rating", rating ? `${rating} out of 5` : "Not given"],
    ["OK to publish", publish ? "Yes" : "No"],
  ]

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New review from ${name} (${business})`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${review}`,
      html: `<p>${rows
        .map(([k, v]) => `<b>${k}:</b> ${escapeHtml(v)}`)
        .join("<br>")}</p><p style="white-space:pre-wrap">${escapeHtml(review)}</p>`,
    }),
  })

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text())
    return { ok: false, error: "Could not send your review. Please try again." }
  }
  return { ok: true }
}
