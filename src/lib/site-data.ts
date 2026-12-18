/** 0 = green, 1 = mint, 2 = sand. Maps to the tint/ink pairs in globals.css. */
export type Tone = 0 | 1 | 2

export const toneVariant = ["tone0", "tone1", "tone2"] as const
export const toneAvatar = [
  "bg-tint-0 text-ink-0",
  "bg-tint-1 text-ink-1",
  "bg-tint-2 text-ink-2",
] as const

type Row = {
  name: string
  detail: string
  status: string
  next: string
  owner: string
  tone: Tone
}

export type BusinessKey = "re" | "ln" | "ca" | "co"

export type Business = {
  label: string
  title: string
  activity: string[]
  rows: Row[]
}

const row = (
  name: string,
  detail: string,
  status: string,
  next: string,
  owner: string,
  tone: Tone
): Row => ({ name, detail, status, next, owner, tone })

export const businesses: Record<BusinessKey, Business> = {
  re: {
    label: "Real estate",
    title: "Enquiries",
    activity: ["Message received on WhatsApp", "Saved as a lead"],
    rows: [
      row("Neha Kulkarni", "3 BHK, Baner", "New", "Call today, 12:00", "Sana", 0),
      row("Rohit Sharma", "3 BHK, Whitefield", "Visit booked", "Visit on Saturday", "Arjun", 1),
      row("Leela Menon", "Villa, Sarjapur", "Visit booked", "Visit on Sunday", "Sana", 1),
      row("Imran Shaikh", "2 BHK, Hebbal", "Closing", "Collect papers", "Vivek", 2),
      row("Farah Ali", "Shop for rent", "New", "Send photos", "Arjun", 0),
    ],
  },
  ln: {
    label: "Loan team",
    title: "Call list",
    activity: ["Enquiry received on WhatsApp", "Added to the call list"],
    rows: [
      row("Ramesh Iyer", "Home loan, ₹35 lakh", "To call", "Call at 11:20", "Priya", 0),
      row("Pooja Nair", "Car loan, ₹8 lakh", "To call", "Call at 11:35", "Karan", 0),
      row("Salim Sheikh", "Business loan", "Documents", "Get bank statement", "Priya", 1),
      row("Kavya Rao", "Home loan, ₹50 lakh", "Documents", "Check PAN", "Karan", 1),
      row("Deepak Jain", "Loan on property", "With bank", "Ask for update", "Nisha", 2),
    ],
  },
  ca: {
    label: "CA firm",
    title: "Client work",
    activity: ["Files received on WhatsApp", "Saved in the client folder"],
    rows: [
      row("Asha Foods", "GST return", "Waiting", "Due in 3 days", "Meera", 0),
      row("R. K. Motors", "TDS return", "Waiting", "Due in 5 days", "Arun", 0),
      row("Dr. Leena Shah", "Income tax return", "In progress", "Check deductions", "Meera", 1),
      row("Nila Textiles", "Audit", "In progress", "Review ledger", "Arun", 1),
      row("Mehta Traders", "GST return", "Ready", "File today", "Meera", 2),
    ],
  },
  co: {
    label: "Coaching",
    title: "Student enquiries",
    activity: ["Parent wrote on WhatsApp", "Saved as an enquiry"],
    rows: [
      row("Aarav, Class 10", "Maths and Science", "New", "Call the parent", "Ritu", 0),
      row("Diya, Class 12", "Physics", "New", "Send fee details", "Sameer", 0),
      row("Kabir, Class 11", "Chemistry", "Demo class", "Friday, 5 pm", "Ritu", 1),
      row("Sara, Class 9", "Maths", "Demo class", "Saturday, 10 am", "Sameer", 1),
      row("Ishaan, Class 10", "Evening batch", "Joined", "Collect fee", "Ritu", 2),
    ],
  },
}

export const windowViews = ["Custom CRM", "Website", "Mobile app", "Automation"]

export const serviceNames = [
  "Custom CRM",
  "Websites",
  "Custom software",
  "Mobile apps",
  "Workflow automation",
  "AI chatbots",
  "Changes to your existing software",
]

/** `option` is the value written into the contact form's business select. */
export const industries = [
  { name: "Real estate", note: "CRM for enquiries and site visits", tile: "bg-tile-mint", option: "Real estate" },
  { name: "Loans and calling teams", note: "Calling app, call lists and follow-ups", tile: "bg-tile-sand", option: "Loans or calling team" },
  { name: "CA and accounting firms", note: "Client documents and filing dates", tile: "bg-tile-mist", option: "CA or accounting firm" },
  { name: "Shops and showrooms", note: "Website, catalogue and orders", tile: "bg-tile-moss", option: "Shop or showroom" },
  { name: "Clinics", note: "Appointments and reminders", tile: "bg-tile-mist", option: "Clinic" },
  { name: "Schools and coaching", note: "Admissions, fees and parent updates", tile: "bg-tile-moss", option: "School or coaching" },
  { name: "Builders and interior studios", note: "Project website and enquiries", tile: "bg-tile-mint", option: "Builder or interior studio" },
  { name: "Something else?", note: "Tell us.", tile: "bg-primary text-primary-foreground", option: "Something else" },
]

export const businessOptions = industries.map((i) => i.option)

export const demoSteps = [
  "WhatsApp enquiry arrives",
  "Lead is created",
  "Assigned to a team member",
  "Follow-up is due",
  "Owner sees it on a dashboard",
]

export const regions = {
  IN: { label: "India", website: "₹45,000", crm: "₹1,50,000" },
  AE: { label: "UAE", website: "AED 4,500", crm: "AED 11,000" },
  US: { label: "International", website: "$1,200", crm: "$3,000" },
} as const

export type RegionKey = keyof typeof regions

export const needs = [
  "CRM",
  "Website",
  "Mobile app",
  "Automation",
  "AI chatbot",
  "Other software",
]

export const countries = ["India", "UAE", "Another country"]

export const faqs = [
  "How much will it cost?",
  "How long does it take?",
  "Who owns the code?",
  "Where is our data kept?",
  "Can you work on our existing software?",
  "Do WhatsApp messages cost extra?",
  "Do you work with clients outside India?",
]

export type ClientReview = {
  quote: string
  name: string
  business: string
  project: string
}

/** Add reviews here once clients have said yes to publishing. */
export const clientReviews: ClientReview[] = []
