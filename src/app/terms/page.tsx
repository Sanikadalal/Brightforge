import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal"
import { emailLabel, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for using the ${site.name} website and working with us.`,
  alternates: { canonical: "/terms" },
}

const contact = site.email ? (
  <a href={`mailto:${site.email}`}>{emailLabel}</a>
) : (
  <span>{emailLabel}</span>
)

// Draft. Have a lawyer review it, and fill in the bracketed items, before
// relying on it.
export default function Terms() {
  return (
    <LegalPage
      title="Terms"
      intro={`The ground rules for using this website and for working with ${site.name}.`}
      updated="18 December 2026"
      sections={[
        {
          heading: "About these terms",
          body: (
            <p>
              By using this website you agree to these terms. Work we do for a
              client is covered by the written scope and price we agree with
              them. If the two disagree, the written agreement for that project
              comes first.
            </p>
          ),
        },
        {
          heading: "This website",
          body: (
            <>
              <p>
                The content here is for general information. Screens and
                numbers shown in demos and case studies are sketches with
                sample data, unless we say they are real.
              </p>
              <p>
                Please do not misuse the site, try to break or probe it, or
                copy its content or design without our permission.
              </p>
            </>
          ),
        },
        {
          heading: "Prices and quotes",
          body: (
            <p>
              “Starting from” prices are a guide only. The final price depends
              on features, users and integrations. You get the price in writing
              before work starts, and it does not change unless you ask for
              something outside the agreed scope.
            </p>
          ),
        },
        {
          heading: "How projects work",
          body: (
            <ul>
              <li>We agree a written scope, a fixed price and a timeline.</li>
              <li>We show you progress with a demo every week.</li>
              <li>
                Payment is made as set out in the agreement: [PAYMENT
                SCHEDULE].
              </li>
              <li>
                Changes outside the agreed scope are quoted separately before we
                start them.
              </li>
              <li>
                We need timely feedback and the content or access you promised.
                Delays on your side can move the timeline.
              </li>
            </ul>
          ),
        },
        {
          heading: "Who owns the work",
          body: (
            <p>
              Once you have paid in full, you own the software and content we
              built specifically for you. We keep ownership of our own tools,
              code libraries and know-how that we reuse across projects, and
              you may use them as part of your finished product. We may mention
              the project in our portfolio unless you ask us not to.
            </p>
          ),
        },
        {
          heading: "Confidentiality",
          body: (
            <p>
              We treat your business information and files as confidential and
              use them only to do the work. We expect the same care with any
              access or material we give you.
            </p>
          ),
        },
        {
          heading: "Support after launch",
          body: (
            <p>
              We stay available after launch. The terms of ongoing support,
              hosting and maintenance are set out in your agreement: [SUPPORT
              TERMS].
            </p>
          ),
        },
        {
          heading: "Reviews",
          body: (
            <p>
              If you send us a review, we publish it only if you tick the box
              saying we can. You can ask us to remove it at any time.
            </p>
          ),
        },
        {
          heading: "Limits on our responsibility",
          body: (
            <p>
              We work carefully, but we cannot promise software will be free of
              every fault or that it will produce a particular business result.
              To the extent the law allows, our total liability for any claim
              about a project is limited to the amount you paid us for that
              project, and we are not liable for indirect or consequential
              losses such as lost profit.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India. Disputes will be
              handled by the courts in Bengaluru, Karnataka, unless your
              project agreement says otherwise.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              We may update these terms and will change the date at the top when
              we do. Questions? Email {contact}.
            </p>
          ),
        },
      ]}
    />
  )
}
