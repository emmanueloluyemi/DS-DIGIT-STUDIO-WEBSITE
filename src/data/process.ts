export interface ProcessStep {
  number: string;
  slug: string;
  title: string;
  phase: string;
  summary: string;
  whatWeNeed: string;
  whatYouReceive: string;
  duration: string;
}

export const processData: ProcessStep[] = [
  {
    number: "01",
    slug: "discover",
    title: "Discover",
    phase: "Phase One",
    summary:
      "A focused founder conversation, positioning audit, and audience breakdown to pinpoint what actually moves the needle.",
    whatWeNeed: "Your goals, references you like (or dislike), and any existing brand assets.",
    whatYouReceive: "Clear project brief, strategic direction, and fixed scope alignment.",
    duration: "Days 1–3",
  },
  {
    number: "02",
    slug: "plan",
    title: "Plan",
    phase: "Phase Two",
    summary:
      "Information architecture, user flow mapping, platform selection, and a realistic milestone schedule.",
    whatWeNeed: "Sign-off on sitemap, core pages, and key user actions.",
    whatYouReceive: "Structured wireframe blueprint and locked production timeline.",
    duration: "Week 1",
  },
  {
    number: "03",
    slug: "design",
    title: "Design",
    phase: "Phase Three",
    summary:
      "High-contrast editorial layouts, typography pairings, colour tokens, and interactive prototypes reviewed via Loom.",
    whatWeNeed: "Consolidated feedback across two structured review rounds.",
    whatYouReceive: "Complete Figma design system and responsive desktop/mobile screens.",
    duration: "Weeks 2–3",
  },
  {
    number: "04",
    slug: "build",
    title: "Build",
    phase: "Phase Four",
    summary:
      "Clean production code (Next.js, Webflow, WordPress, Wix, or Squarespace), custom motion choreography, and live staging links.",
    whatWeNeed: "Final copy, media approvals, and domain/DNS access when ready.",
    whatYouReceive: "Live staging URL updated continuously so you can test on real devices.",
    duration: "Weeks 3–5",
  },
  {
    number: "05",
    slug: "launch",
    title: "Launch",
    phase: "Phase Five",
    summary:
      "Cross-browser QA, accessibility & SEO verification, DNS cutover, and a smooth, zero-stress go-live.",
    whatWeNeed: "Final go-live approval.",
    whatYouReceive: "Production deployment, 100% IP handover, and analytics connected.",
    duration: "Launch Week",
  },
  {
    number: "06",
    slug: "support",
    title: "Support",
    phase: "Phase Six",
    summary:
      "30-day post-launch warranty, recorded walkthroughs for your team, and optional ongoing creative partnership.",
    whatWeNeed: "Any post-launch tweaks or future campaign goals.",
    whatYouReceive: "Video handoff library, bug coverage, and direct WhatsApp access.",
    duration: "30 Days + Ongoing",
  },
];
