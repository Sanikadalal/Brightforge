import type { MetadataRoute } from "next"
import { site } from "@/lib/site"
import { servicePages } from "@/lib/services-data"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...servicePages.map((s) => `/services/${s.slug}`),
    "/work/loandesk",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: new URL(path, site.url).toString(),
  }))
}
