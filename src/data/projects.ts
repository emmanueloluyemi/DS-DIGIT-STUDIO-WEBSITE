export type ProjectCategory =
  | "Branding"
  | "Web"
  | "AI Video"
  | "Social"
  | "Content";

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  tagline: string;
  year: string;
  isConcept: boolean;
  isNda: boolean;
  tone: "crimson" | "offwhite" | "black" | "deep-crimson" | "warm-grey";
  // PLACEHOLDER: Replace with real image path (e.g. "/images/projects/kinetic.jpg") when supplied
  posterImage: string | null;
  // PLACEHOLDER: Optional looping video path (e.g. "/media/kinetic.mp4")
  video: string | null;
  deliverables: string[];
  overview: string;
  challenge: string;
  solution: string;
  specs: { label: string; value: string }[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: "kinetic-luxury",
    number: "01",
    title: "Kinetic Luxury",
    category: "AI Video",
    tags: ["AI Video Direction", "Motion Identity", "3D Visuals"],
    tagline:
      "Cinematic visual identity and AI-directed product motion reel for an avant-garde horology concept.",
    year: "2024",
    isConcept: true,
    isNda: false,
    tone: "crimson",
    posterImage: "/images/case_kinetic_luxury_1795740589563.jpg",
    video: null,
    deliverables: [
      "AI Video Direction",
      "Motion Identity System",
      "3D Chronometer Concepts",
      "Editorial Typography",
    ],
    overview:
      "Kinetic Luxury is a studio-initiated concept exploring how generative cinematography and Swiss mechanical precision can share a single visual language.",
    challenge:
      "Traditional luxury watch campaigns rely on static heritage tropes. The goal was to inject kinetic tension, macro-scale drama, and rhythmic pacing without losing tactile sophistication.",
    solution:
      "We combined procedural 3D framing with AI-directed motion sequences, anchored by stark Bricolage Grotesque typography and deep crimson rim lighting.",
    specs: [
      { label: "Status", value: "Studio Concept" },
      { label: "Format", value: "4K Motion + Web" },
      { label: "Direction", value: "Emmanuel Oluyemi" },
    ],
  },
  {
    slug: "aura-fintech",
    number: "02",
    title: "Aura Fintech",
    category: "Web",
    tags: ["Next.js", "Design System", "Protected Under NDA"],
    tagline:
      "Full-stack web architecture and design system for an institutional liquidity platform.",
    year: "2024",
    isConcept: false,
    isNda: true,
    tone: "offwhite",
    posterImage: "/images/case_aura_fintech_1795740590043.jpg",
    video: null,
    deliverables: [
      "Next.js App Router Architecture",
      "Institutional UI System",
      "Performance Optimization",
    ],
    overview:
      "A confidential client engagement focused on speed, clarity, and institutional trust. Full case breakdown and live walkthrough are available privately on request.",
    challenge:
      "Consolidate dense financial workflows into a calm, high-trust interface that loads instantaneously on any connection.",
    solution:
      "Engineered a modular component library and static-first Next.js architecture with strict accessibility and sub-400ms route transitions. Protected under NDA.",
    specs: [
      { label: "Status", value: "Protected Under NDA" },
      { label: "Access", value: "Available on Request" },
      { label: "Stack", value: "Next.js + TypeScript" },
    ],
  },
  {
    slug: "neo-archive",
    number: "03",
    title: "Neo Archive",
    category: "Web",
    tags: ["Three.js / WebGL", "Sound", "Creative Engineering"],
    tagline:
      "Experimental 3D browser archive cataloging industrial artifacts with spatial interaction.",
    year: "2024",
    isConcept: true,
    isNda: false,
    tone: "black",
    posterImage: "/images/case_neo_archive_1795740590110.jpg",
    video: null,
    deliverables: [
      "Three.js / WebGL Scene",
      "Interactive Archive UI",
      "Micro-Interaction System",
    ],
    overview:
      "A studio R&D experiment investigating how 3D spatial navigation can feel effortless on both desktop pointer devices and mobile touchscreens.",
    challenge:
      "Keep real-time WebGL rendering locked at 60 fps while maintaining crisp editorial typography and keyboard accessibility.",
    solution:
      "Built lightweight instanced geometries with cursor-reactive spring physics, paired with a clean fallback for reduced-motion and non-WebGL environments.",
    specs: [
      { label: "Status", value: "Studio Concept" },
      { label: "Frame Target", value: "60 FPS" },
      { label: "Engine", value: "React Three Fiber" },
    ],
  },
  {
    slug: "verve-apparel",
    number: "04",
    title: "Verve Apparel",
    category: "Branding",
    tags: ["Branding", "E-Commerce", "Content Creation"],
    tagline:
      "High-contrast editorial lookbook, identity system, and digital commerce concept.",
    year: "2024",
    isConcept: true,
    isNda: false,
    tone: "deep-crimson",
    posterImage: "/images/service_branding_1795740587482.jpg",
    video: null,
    deliverables: [
      "Visual Identity",
      "Editorial Lookbook",
      "Social Launch Kit",
      "E-Commerce UX",
    ],
    overview:
      "A studio concept exploring asymmetric fashion commerce—replacing sterile product grids with gallery-paced storytelling and tactile hover previews.",
    challenge:
      "Balance expressive editorial layouts with frictionless sizing selection and fast checkout.",
    solution:
      "Paired oversized display headlines with an understated, high-contrast product drawer and cohesive short-form social launch assets.",
    specs: [
      { label: "Status", value: "Studio Concept" },
      { label: "Scope", value: "Brand + Commerce" },
      { label: "Direction", value: "Emmanuel Oluyemi" },
    ],
  },
  {
    slug: "chroma-os",
    number: "05",
    title: "Chroma OS",
    category: "Social",
    tags: ["Design Tokens", "Campaign Launch", "Protected Under NDA"],
    tagline:
      "Design system tokens and launch campaign assets for a developer tooling suite.",
    year: "2025",
    isConcept: false,
    isNda: true,
    tone: "warm-grey",
    posterImage: "/images/service_web_dev_1795740589347.jpg",
    video: null,
    deliverables: [
      "Design Token System",
      "Launch Campaign Visuals",
      "Social & Email Assets",
    ],
    overview:
      "Confidential product launch support covering visual tokens, social rollout templates, and technical documentation styling. Available to review privately under NDA.",
    challenge:
      "Unify product UI and marketing campaigns under a single cohesive token system prior to public beta.",
    solution:
      "Delivered dual-theme design tokens alongside a modular social and email campaign kit. Protected under NDA.",
    specs: [
      { label: "Status", value: "Protected Under NDA" },
      { label: "Access", value: "Available on Request" },
      { label: "Year", value: "2025" },
    ],
  },
];
