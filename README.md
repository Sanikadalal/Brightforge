# Brightforge

Marketing site for Brightforge, a software agency in Bengaluru. Built with Next.js 16, React 19, Tailwind 4 and shadcn/ui.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

This Next.js version has breaking changes. Read the guides in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | Digits only with country code, e.g. `919876543210`. Used by the contact form and the WhatsApp button. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Yes | Shown in the footer and on the Privacy and Terms pages. |
| `NEXT_PUBLIC_SITE_URL` | Production | Public address, e.g. `https://brightforge.in`. Used for the sitemap, canonical URLs and share image. Falls back to the Vercel production URL, then `localhost:3000`. |
| `RESEND_API_KEY` | For reviews | Key for sending review emails through [Resend](https://resend.com). |
| `REVIEWS_TO_EMAIL` | No | Where reviews are sent. Falls back to `NEXT_PUBLIC_CONTACT_EMAIL`. |
| `REVIEWS_FROM_EMAIL` | No | Sender address. Needs a domain verified in Resend. Defaults to Resend's test sender. |

Until the WhatsApp number and email are set, the site shows `[WHATSAPP NUMBER]` and `[EMAIL]` placeholders. Without `RESEND_API_KEY`, the review form shows "Reviews are not set up yet".

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run start`: serve the production build
- `npm run lint`: run ESLint

## Project layout

- `src/app`: routes (`/`, `/work/loandesk`, `/privacy`, `/terms`), sitemap, robots, share image, and the review server action
- `src/components/site`: page sections
- `src/components/ui`: shadcn primitives
- `src/lib/site.ts`: site name, URLs and contact details
- `src/lib/site-data.ts`: page content
- `design`: original design files

## Before launch

- The Privacy and Terms pages are drafts. Have a lawyer review them.
- Set the environment variables above in Vercel.
- Verify a sending domain in Resend and set `REVIEWS_FROM_EMAIL`.

## Deploy

Deploy on [Vercel](https://vercel.com). Set the environment variables in the project settings first.
