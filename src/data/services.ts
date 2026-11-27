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
    shortTagline: "Logos, identity systems, illustration, print and social assets",
    summary:
      "Complete visual identity systems built to cut through saturated markets. We craft distinctive marks, typographic hierarchies, illustration suites, print collateral, and social templates that feel unmistakable.",
    included: [
      "Primary & secondary logo systems",
      "Typography, colour tokens & grid rules",
      "Custom illustration & graphic assets",
      "Print collateral, packaging & social kits",
      "Comprehensive brand guidelines book",
    ],
    howItWorks: [
      "Audit your market position, audience, and competitors.",
      "Explore two to three distinct visual territories with real-world mockups.",
      "Refine the chosen direction across type, colour, and motion behaviour.",
      "Deliver production vector files, Figma libraries, and usage rules.",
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
    shortTagline: "Custom builds, Wix, Squarespace, WordPress, landing pages, e-commerce, performance and SEO",
    summary:
      "Fast, responsive, motion-driven websites tailored to how your team actually operates. Whether you need a bespoke Next.js + WebGL flagship or a clean, editable Webflow, WordPress, Wix, or Squarespace build.",
    included: [
      "Custom Next.js / React or CMS builds (Webflow, WordPress, Wix, Squarespace)",
      "High-converting landing pages & e-commerce storefronts",
      "Interactive motion, 3D & micro-interactions",
      "Technical SEO, metadata & Core Web Vitals optimization",
      "Post-launch handoff training",
    ],
    howItWorks: [
      "Map user journeys, conversion goals, and the right platform for your team.",
      "Design high-contrast editorial layouts in Figma with interactive prototypes.",
      "Build on live staging URLs with responsive QA across mobile, tablet, and desktop.",
      "Launch with full analytics, SEO checks, and 30-day post-launch support.",
    ],
    tools: ["Next.js", "React", "Webflow", "WordPress", "Wix", "Squarespace", "Figma"],
    relatedProjectSlug: "aura-fintech",
    image: "/images/service_web_dev_1795740589347.jpg",
    tone: "offwhite",
    faq: [
      {
        q: "Which platform will you recommend for us?",
        a: "Custom Next.js for speed and bespoke interactions; Webflow, WordPress, Wix, or Squarespace when your team wants effortless visual editing.",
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
    slug: "ai-video-animation",
    title: "AI Video & Animation",
    shortTagline: "AI-generated video, motion graphics, 2D/3D animation, video editing",
    summary:
      "Cinematic product teasers, AI-directed campaign films, kinetic typography, and 2D/3D motion graphics. We combine generative video tools like Seedance and Higgsfield with sharp editorial pacing.",
    included: [
      "AI-generated commercial concepts & campaign reels",
      "2D & 3D motion graphics and title sequences",
      "Short-form & long-form video editing",
      "Sound design & kinetic typography",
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
    slug: "social-media-digital-marketing",
    title: "Social Media & Digital Marketing",
    shortTagline: "Content calendars, management, campaigns, email",
    summary:
      "Consistent, high-craft digital presence that turns attention into enquiries. From structured content calendars and channel management to lifecycle email flows in Klaviyo, Mailchimp, and HubSpot.",
    included: [
      "Monthly content calendars & channel management",
      "Campaign creative direction & paid ad assets",
      "Email marketing flows & newsletters (Klaviyo, Mailchimp, HubSpot)",
      "Performance reporting & iteration",
    ],
    howItWorks: [
      "Audit your current channels, email lists, and conversion leaks.",
      "Build a repeatable content and email system tailored to your audience.",
      "Ship assets on schedule and refine based on real engagement data.",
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
  {
    id: "content-creation",
    number: "05",
    slug: "content-creation",
    title: "Content Creation",
    shortTagline: "Copy, visuals, short-form video",
    summary:
      "Sharp copywriting, scroll-stopping visuals, and punchy short-form video built for founders and brands who refuse to sound generic.",
    included: [
      "Website, campaign & social copywriting",
      "Custom visual carousels & editorial graphics",
      "Short-form video cuts (Reels, TikTok, Shorts)",
    ],
    howItWorks: [
      "Capture your voice and core talking points in a brief founder chat.",
      "Produce cohesive batches of copy, graphics, and short-form edits.",
      "Deliver ready-to-publish assets every week.",
    ],
    tools: ["CapCut", "Photoshop", "Illustrator", "Figma"],
    relatedProjectSlug: "verve-apparel",
    image: "/images/service_content_creation_1795740589936.jpg",
    tone: "offwhite",
    faq: [
      {
        q: "Can we book a monthly content batch?",
        a: "Yes — monthly content retainers are available for ongoing brand momentum.",
      },
    ],
  },
  {
    id: "something-else",
    number: "06",
    slug: "something-else",
    title: "Something Else?",
    shortTagline: "Custom creative requests",
    summary:
      "Have an unconventional brief — an interactive 3D pitch deck, a custom web experiment, or a hybrid creative sprint? Tell Emmanuel what you're imagining and we'll scope it directly.",
    included: [
      "Interactive 3D / WebGL prototypes",
      "Investor pitch decks & launch microsites",
      "Custom creative direction & design advisory",
    ],
    howItWorks: [
      "Jump on a quick WhatsApp chat or 30-minute call to unpack the idea.",
      "Receive a clear feasibility check, fixed scope, and timeline within 24 hours.",
    ],
    tools: ["Next.js", "React", "Figma", "Seedance", "Higgsfield"],
    relatedProjectSlug: "neo-archive",
    image: "/images/service_custom_rd_1795740589157.jpg",
    tone: "crimson",
    faq: [
      {
        q: "What if we're not sure which service fits?",
        a: "Message Emmanuel directly on WhatsApp or via the contact form — we'll figure out the cleanest path together.",
      },
    ],
  },
];
