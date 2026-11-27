export interface FaqItem {
  id: string;
  group:
    | "Working together"
    | "Pricing and timelines"
    | "Platforms"
    | "Process"
    | "Support";
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: "team",
    group: "Working together",
    question: "Do you work alone or with a team?",
    answer:
      "I personally lead and build every project at Digit Studio—so you always have direct access to me, never a junior account manager. When a project calls for specialized 3D, motion, or strategy support, I bring in vetted senior team members from our UK and US network.",
  },
  {
    id: "platform",
    group: "Platforms",
    question: "Which platform is best for my website?",
    answer:
      "It depends on how your team works. If you want maximum speed, custom interactions, and full control, I build in Next.js and React. If your team prefers visual editing without touching code, Webflow, WordPress, Wix, or Squarespace are great options—we choose based on your workflow, not agency habit.",
  },
  {
    id: "cost",
    group: "Pricing and timelines",
    question: "How much does a website cost?",
    answer:
      "Every project is scoped with a clear, fixed price based on deliverables and timeline. Focused landing pages and brand sprints typically start from $500–$1,000, full multi-page websites range from $1,000–$5,000, and custom ecosystems are $5,000+. Message me with your goals and I'll send a clear breakdown within 24 hours.",
  },
  {
    id: "meet",
    group: "Working together",
    question: "Can we meet in person?",
    answer:
      "Yes. We're remote-first across Nigeria, the UK, and the US, and we hop on Google Meet or Zoom daily. For larger engagements, clients also fly me out for on-site kickoffs and creative sprints.",
  },
  {
    id: "reply",
    group: "Working together",
    question: "How fast do you reply?",
    answer:
      "Usually under 2 hours on WhatsApp (+234 802 863 4791) or email during Lagos (WAT) business hours, and always within 24 hours worldwide.",
  },
  {
    id: "process-revisions",
    group: "Process",
    question: "How do revisions and milestones work?",
    answer:
      "Projects move through six clear stages—Discover, Plan, Design, Build, Launch, Support—with live staging links and async Loom walkthroughs. Every milestone includes structured revision rounds so nothing feels rushed or vague.",
  },
  {
    id: "nda",
    group: "Process",
    question: "Can you work under an NDA?",
    answer:
      "Yes, routinely. Confidential client work stays strictly private, and we never publish NDA work without explicit permission.",
  },
  {
    id: "post-launch",
    group: "Support",
    question: "What happens after launch?",
    answer:
      "Every build includes a 30-day post-launch warranty for fixes and adjustments, plus recorded video guides so your team can update content confidently. Ongoing retainers are also available.",
  },
];
