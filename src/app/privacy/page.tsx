import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal"
import { emailLabel, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} collects and uses your information.`,
  alternates: { canonical: "/privacy" },
}

const contact = site.email ? (
  <a href={`mailto:${site.email}`}>{emailLabel}</a>
) : (
  <span>{emailLabel}</span>
)

// Draft. Have a lawyer review it before relying on it.
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy"
      intro={`This page explains what ${site.name} collects when you use this website or contact us, and what we do with it.`}
      updated="18 December 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              {site.name} is a software agency in Bengaluru, India, run by
              Sanika Dalal. When this page says “we”, it means {site.name}. You
              can reach us at {contact}.
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <>
              <p>We only collect what you choose to send us:</p>
              <ul>
                <li>
                  <b>WhatsApp and email enquiries.</b> Your name, phone number or
                  email address, and whatever you write to us. The contact form
                  on this site does not send anything to our servers. It opens
                  WhatsApp with your message filled in, and you decide whether
                  to send it.
                </li>
                <li>
                  <b>Reviews.</b> If you use the review form: your name, your
                  business, what we built for you, your rating, your review and
                  whether you allow us to publish it.
                </li>
                <li>
                  <b>Project information.</b> If you become a client, the
                  business details and files you share so we can do the work.
                </li>
              </ul>
              <p>
                The site does not use advertising or analytics cookies, and it
                does not track you across other websites. Our hosting provider
                keeps standard server logs, such as IP address and pages
                requested, for security and to keep the site running.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To reply to your enquiry and prepare a scope and price.</li>
              <li>To do the work you hired us for and to support it afterwards.</li>
              <li>
                To publish your review on this website, but only if you ticked
                the box saying we can.
              </li>
              <li>To meet legal and tax obligations.</li>
            </ul>
          ),
        },
        {
          heading: "Who we share it with",
          body: (
            <>
              <p>
                We do not sell your information. We use a few services to run
                the business, and they handle data on our behalf:
              </p>
              <ul>
                <li>Vercel, which hosts this website.</li>
                <li>Resend, which delivers the emails sent by the review form.</li>
                <li>
                  WhatsApp (Meta), if you message us there. WhatsApp’s own
                  privacy policy applies to that conversation.
                </li>
              </ul>
              <p>
                These providers may process data outside India. We may also
                disclose information if the law requires it.
              </p>
            </>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep enquiries and project records for as long as we need them
              to serve you and to meet legal and accounting requirements. You
              can ask us to delete an enquiry or a review at any time.
              Published reviews stay on the site until you ask us to remove them.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <>
              <p>You can ask us to:</p>
              <ul>
                <li>tell you what we hold about you,</li>
                <li>correct it,</li>
                <li>delete it, or</li>
                <li>stop using your review.</li>
              </ul>
              <p>
                Email {contact} and we will respond within a reasonable time. We
                handle personal data in line with India’s Digital Personal Data
                Protection Act, 2023.
              </p>
            </>
          ),
        },
        {
          heading: "Security",
          body: (
            <p>
              We use reputable providers and keep access to your information
              limited. No system is completely secure, so please do not send
              passwords or card numbers by WhatsApp or email.
            </p>
          ),
        },
        {
          heading: "Changes to this page",
          body: (
            <p>
              If we change how we handle information, we will update this page
              and the date at the top.
            </p>
          ),
        },
      ]}
    />
  )
}
