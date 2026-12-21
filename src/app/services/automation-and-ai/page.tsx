import type { Metadata } from "next"
import { ServiceView } from "@/components/site/service-view"
import { serviceBySlug } from "@/lib/services-data"

const service = serviceBySlug("automation-and-ai")!

export const metadata: Metadata = {
  title: service.name,
  description: service.description,
  alternates: { canonical: `/services/${service.slug}` },
}

export default function Page() {
  return <ServiceView slug="automation-and-ai" />
}
