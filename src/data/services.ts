export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTagline: string;
  summary: string;
  included: string[];
  howItWorks: string[];
  tools: string[];
  relatedProjectSlug: string;
  image: string;
  tone: "crimson" | "obsidian" | "offwhite";
  faq: { q: string; a: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "branding",
    number: "01",
    slug: "branding-graphic-design",
    title: "Branding & Graphic Design",
    shortTagline: "Logo design, identity systems, marketing & visual communication",
    summary:
      "We create distinctive visual identities and purposeful design assets that help brands communicate clearly and stand out.",
    included: [
      "Logo design",
      "Brand identity systems",
      "Marketing and promotional designs",
      "Social media graphics",
      "Visual communication",
    ],
    howItWorks: [
      "Understand your market position, audience, and brand voice.",
      "Explore distinct visual directions with real-world applications.",
      "Refine typography, colour tokens, and identity rules.",
      "Deliver production vector files, design systems, and brand assets.",
    ],
    tools: ["Figma", "Illustrator", "Photoshop"],
    relatedProjectSlug: "kinetic-luxury",
    image: "/images/service_branding_1795740587482.jpg",
    tone: "crimson",
    faq: [
      {
        q: "How long does a full brand identity take?",
        a: "Most identity sprints run 2 to 4 weeks depending on collateral scope.",
      },
      {
        q: "Do we get all source files?",
        a: "Yes — vector SVG/EPS/AI files, Figma design systems, and web-ready exports.",
      },
    ],
  },
  {
    id: "web",
    number: "02",
    slug: "web-design-development",
    title: "Web Design & Development",
    shortTagline: "Custom builds, WordPress, full-stack, SEO & web applications",
    summary:
      "We design and develop digital experiences that combine usability, performance and visual quality.",
    included: [
      "Website design",
      "WordPress development",
      "Custom website development",
      "Front-end and back-end development",
      "Full-stack development",
      "Search engine optimisation",
      "SaaS and web application development",
    ],
    howItWorks: [
      "Map user journeys, conversion goals, and the right technical stack.",
      "Design high-contrast editorial layouts with interactive prototypes.",
      "Build on live staging URLs with responsive QA across devices.",
      "Launch with full analytics, SEO checks, and post-launch support.",
    ],
    tools: ["Next.js", "React", "WordPress", "Figma"],
    relatedProjectSlug: "aura-fintech",
    image: "/images/service_web_dev_1795740589347.jpg",
    tone: "offwhite",
    faq: [
      {
        q: "Which platform will you recommend for us?",
        a: "Custom Next.js for speed and bespoke interactions, or WordPress when your team wants familiar visual editing.",
      },
      {
        q: "Is SEO included?",
        a: "Yes — semantic HTML, structured data, sitemap, Open Graph, and Core Web Vitals optimization are built in.",
      },
    ],
  },
  {
    id: "ai-video",
    number: "03",
    slug: "ai-video-creative-production",
    title: "AI Video & Creative Production",
    shortTagline: "AI video production, product ads, short-form & visual storytelling",
    summary:
      "We use emerging creative technologies and production workflows to create compelling visual content.",
    included: [
      "AI video production",
      "Product advertisements",
      "AI-generated promotional videos",
      "Short-form video content",
      "Creative video editing",
      "Visual storytelling",
    ],
    howItWorks: [
      "Lock the creative treatment, visual references, and narrative arc.",
      "Generate and art-direct keyframes and motion passes.",
      "Edit, colour-grade, and score with tight rhythmic pacing.",
      "Deliver master cuts sized for web, widescreen, and vertical social feeds.",
    ],
    tools: ["Seedance", "Higgsfield", "CapCut", "Figma"],
    relatedProjectSlug: "kinetic-luxury",
    image: "/images/service_ai_video_1795740588502.jpg",
    tone: "crimson",
    faq: [
      {
        q: "Can AI video match our existing brand look?",
        a: "Yes — we art-direct every frame using your colour palette, lighting mood, and typography.",
      },
    ],
  },
  {
    id: "social-marketing",
    number: "04",
    slug: "digital-marketing-social-media",
    title: "Digital Marketing & Social Media",
    shortTagline: "Social media management, content planning & brand communication",
    summary:
      "We help businesses build a consistent digital presence and communicate effectively with their audiences.",
    included: [
      "Social media management",
      "Digital content planning",
      "Social media content creation",
      "Digital brand communication",
    ],
    howItWorks: [
      "Audit your current channels and audience communication.",
      "Build a repeatable content system tailored to your brand.",
      "Ship assets on schedule and refine based on real engagement.",
    ],
    tools: ["Mailchimp", "Klaviyo", "HubSpot", "Photoshop", "CapCut"],
    relatedProjectSlug: "verve-apparel",
    image: "/images/service_social_marketing_1795740588484.jpg",
    tone: "obsidian",
    faq: [
      {
        q: "Do you handle both strategy and asset design?",
        a: "Yes — we plan the calendar, write the copy, design the visuals, and schedule or hand off cleanly.",
      },
    ],
  },
];
