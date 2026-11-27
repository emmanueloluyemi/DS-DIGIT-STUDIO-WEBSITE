# DIGIT STUDIO

Founder-led creative and digital studio by **Emmanuel Oluyemi**. Built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, and Three.js / React Three Fiber.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example`:
- `NEXT_PUBLIC_SITE_URL`: Canonical site URL for Open Graph, `sitemap.xml`, and `robots.txt`.
- **Resend (recommended):** `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`.
- **Or Nodemailer SMTP:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`.
- If neither is set locally, `/api/contact` logs enquiries to the server console and returns `200 OK` for testing.

## Editing Content

All copy, projects, services, stats, tools, and FAQs live in typed data files under `src/data/`:
- `src/data/site.ts` — Founder info, availability badge toggle, WhatsApp/email/social links, portrait & hero video slots, UK/US team cards.
- `src/data/projects.ts` — Case studies (`posterImage`, `video`, `tone`, `isConcept`, `isNda`).
- `src/data/services.ts` — The 6 core services and their dedicated detail pages.
- `src/data/process.ts` — The 6 project steps.
- `src/data/stats.ts` — Proof metrics (including the editable 4th stat).
- `src/data/tools.ts` — Tools & platforms marquee rows.
- `src/data/faq.ts` — Grouped FAQ items.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab.
2. Import into Vercel and add your environment variables from `.env.example`.
3. Deploy — static routes are pre-rendered automatically and `/api/contact` runs as a serverless function.
