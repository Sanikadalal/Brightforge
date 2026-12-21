/** One entry per page at /services/[slug]. No prices: every project is quoted. */
export type ServicePage = {
  slug: string
  /** Short verb used on the home page, e.g. "Organise". */
  label: string
  name: string
  title: string
  description: string
  intro: string
  fitIf: string[]
  gets: [string, string][]
  /** Pre-filled WhatsApp message. */
  ask: string
}

export const servicePages: ServicePage[] = [
  {
    slug: "crm",
    label: "Organise",
    name: "Custom CRM",
    title: "A CRM your team will actually use",
    description:
      "A custom CRM built around the steps your team already follows. Every lead, customer and follow-up in one place. Built by Brightforge in Bengaluru.",
    intro:
      "Every lead, customer and follow-up in one place, set up around the steps you already follow. Nothing slips, and you see it all on one screen.",
    fitIf: [
      "Leads arrive on WhatsApp, calls and Excel sheets, and some get lost.",
      "You are not sure who called whom, or when to follow up.",
      "Off-the-shelf CRMs have too many features and your team ignores them.",
    ],
    gets: [
      ["Your steps, your stages", "Stages and fields match how your team sells today, not a generic template."],
      ["Follow-up reminders", "Every lead has a next step and a date. Overdue ones stand out."],
      ["Owner dashboard", "See new, active and closed leads, and each person's work, on one screen."],
      ["Leads from where they arrive", "WhatsApp enquiries and your existing Excel sheet flow in."],
      ["Room to grow", "Start with the part you need most. Add users and features later."],
    ],
    ask: "Hi Brightforge, I want to talk about a custom CRM for my business.",
  },
  {
    slug: "websites",
    label: "Attract",
    name: "Websites",
    title: "Websites that bring in customers",
    description:
      "Fast websites built to turn visitors into enquiries, for businesses in India, the UAE and beyond. Built by Brightforge in Bengaluru.",
    intro:
      "Fast to load, sharp on every phone, and built so a visitor can message you in one tap. A website that shows what you do and gets you enquiries.",
    fitIf: [
      "Your website looks old, or you have none.",
      "People find you but do not contact you.",
      "You want one clear page that explains what you do.",
    ],
    gets: [
      ["A clear message", "What you do and who it is for, said in one line at the top."],
      ["Built for phones", "Most visitors arrive on a phone. We design for that first."],
      ["One-tap enquiries", "WhatsApp, call or form, so a visitor can reach you in seconds."],
      ["Fast to load", "Slow sites lose visitors. Ours are built to open quickly."],
      ["Found on Google", "Clean structure and page titles so search engines understand your site."],
    ],
    ask: "Hi Brightforge, I want to talk about a website for my business.",
  },
  {
    slug: "mobile-apps",
    label: "Reach",
    name: "Mobile apps",
    title: "Mobile apps for customers and staff",
    description:
      "Mobile apps for your customers or your team, built to fit your business. Built by Brightforge in Bengaluru.",
    intro:
      "Put your service in your customers' pockets, or give your team the tools they need on the go. An app built around one clear job.",
    fitIf: [
      "Your team works in the field and needs updates on their phone.",
      "Customers keep asking for an app.",
      "You want notifications that reach people, not just emails.",
    ],
    gets: [
      ["One clear job", "We start with the main thing the app must do well."],
      ["Built for the phones your people use", "We pick the platform with you, based on who will use the app."],
      ["Notifications", "Reminders and updates reach people on their phone."],
      ["Connected to your system", "The app and your CRM or dashboard share the same data."],
      ["A demo every week", "You try the app on your own phone as it takes shape."],
    ],
    ask: "Hi Brightforge, I want to talk about a mobile app for my business.",
  },
  {
    slug: "custom-software",
    label: "Build",
    name: "Custom software",
    title: "Custom software, made to fit",
    description:
      "Custom software built to fit how your business works, instead of forcing your business to fit the software. Built by Brightforge in Bengaluru.",
    intro:
      "Dashboards, portals and internal tools built around your process. If a ready-made tool does half the job, we build the right one, or add what is missing.",
    fitIf: [
      "You run your business on three versions of the same Excel.",
      "Your software does only half the job.",
      "You need a tool that does not exist yet.",
    ],
    gets: [
      ["Built around your process", "We learn how you work first, then build the tool to match."],
      ["One system everyone sees", "Replace scattered sheets with one source of truth."],
      ["Changes to existing software", "Already have software? We add the missing feature or report without starting again."],
      ["Users and permissions", "Each person sees what they need, nothing more."],
      ["Support after launch", "We stay available once your team starts using it."],
    ],
    ask: "Hi Brightforge, I want to talk about custom software for my business.",
  },
  {
    slug: "automation-and-ai",
    label: "Automate",
    name: "Automation and AI",
    title: "Automation that does the busywork",
    description:
      "Automate repeat tasks and add AI to your firm, shaped to how you work. Built by Brightforge in Bengaluru.",
    intro:
      "The copying, reminding and reporting your team does by hand now happens on its own. We also add AI where it helps, built around how you work.",
    fitIf: [
      "Your team copies the same data between tools every day.",
      "Reminders and reports depend on someone remembering.",
      "You want AI in your firm but do not know where to start.",
    ],
    gets: [
      ["Automate the busywork", "Copying data, reminders, follow-ups and weekly reports run on their own."],
      ["AI where it helps", "Assistants that draft replies and summarise documents, for the tasks that suit it."],
      ["Shaped to your firm", "Tell us how you work. We build it that way."],
      ["Works with your tools", "We connect to the tools you already use."],
      ["Start with one task", "Pick the most painful task first. Add more once it works."],
    ],
    ask: "Hi Brightforge, I want to automate a task or add AI to my business.",
  },
  {
    slug: "chatbots",
    label: "Respond",
    name: "AI chatbots",
    title: "AI chatbots that reply 24/7",
    description:
      "AI chatbots that answer customers around the clock, capture leads and hand over to your team. Built by Brightforge in Bengaluru.",
    intro:
      "Customers get an instant answer, any hour. The chatbot captures their details and hands the conversation to your team when it matters.",
    fitIf: [
      "Customers ask the same questions all day.",
      "Enquiries arrive at night and wait until morning.",
      "You want every lead captured, even when the team is busy.",
    ],
    gets: [
      ["Instant answers", "Common questions answered straight away, in your tone."],
      ["Captures leads", "Name, number and need saved into your CRM."],
      ["Hands off to you", "When a person is needed, your team gets the conversation."],
      ["On WhatsApp and your website", "Meet customers where they already write to you."],
      ["Trained on your business", "Your services, hours and answers, not generic replies."],
    ],
    ask: "Hi Brightforge, I want to talk about an AI chatbot for my business.",
  },
]

export const serviceBySlug = (slug: string) =>
  servicePages.find((s) => s.slug === slug)
