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
    slug: "discovery",
    title: "Discovery",
    phase: "Phase One",
    summary:
      "We understand your business, goals, audience and project requirements.",
    whatWeNeed: "Your goals, references you like (or dislike), and any existing brand assets.",
    whatYouReceive: "Clear project brief, strategic direction, and fixed scope alignment.",
    duration: "Stage 01",
  },
  {
    number: "02",
    slug: "strategy-direction",
    title: "Strategy & Direction",
    phase: "Phase Two",
    summary:
      "We establish the right creative and technical direction for the project.",
    whatWeNeed: "Alignment on scope, core deliverables, and priorities.",
    whatYouReceive: "Structured roadmap, architecture plan, and creative direction.",
    duration: "Stage 02",
  },
  {
    number: "03",
    slug: "design-development",
    title: "Design & Development",
    phase: "Phase Three",
    summary:
      "We transform the agreed direction into a carefully executed solution.",
    whatWeNeed: "Brand assets, copy, and timely feedback at key checkpoints.",
    whatYouReceive: "High-craft design, production code, or creative assets on live staging.",
    duration: "Stage 03",
  },
  {
    number: "04",
    slug: "review-refinement",
    title: "Review & Refinement",
    phase: "Phase Four",
    summary:
      "We review the work, gather feedback and make the necessary refinements.",
    whatWeNeed: "Consolidated review notes across agreed revision rounds.",
    whatYouReceive: "Polished, responsive, and QA-tested deliverables ready for release.",
    duration: "Stage 04",
  },
  {
    number: "05",
    slug: "delivery",
    title: "Delivery",
    phase: "Phase Five",
    summary:
      "We deliver the completed work and ensure the agreed requirements are met.",
    whatWeNeed: "Final sign-off and launch/handover details.",
    whatYouReceive: "Final production files, deployment, full handover, and ongoing support.",
    duration: "Stage 05",
  },
];
