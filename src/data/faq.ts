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
    id: "services",
    group: "Working together",
    question: "What services does DIGIT STUDIO offer?",
    answer:
      "We offer branding and graphic design, website design and development, AI video production, digital marketing and social media solutions.",
  },
  {
    id: "who-we-work-with",
    group: "Working together",
    question: "Who do you work with?",
    answer:
      "We work with small businesses, growing brands, entrepreneurs and established companies looking for thoughtful creative and digital solutions.",
  },
  {
    id: "custom-website",
    group: "Platforms",
    question: "Can I request a custom website?",
    answer:
      "Yes. We work on custom website projects, including design, development and other agreed technical requirements.",
  },
  {
    id: "ai-video",
    group: "Working together",
    question: "Do you create AI product advertisements?",
    answer:
      "Yes. We produce AI-assisted product videos, promotional content and other creative video solutions.",
  },
  {
    id: "start-project",
    group: "Process",
    question: "How do I start a project?",
    answer:
      "You can contact us through the project enquiry form or our existing contact channels. We will review your requirements and discuss the next steps.",
  },
  {
    id: "remote",
    group: "Working together",
    question: "Can I work with DIGIT STUDIO remotely?",
    answer:
      "Yes. We are based in Africa and work with clients internationally.",
  },
  {
    id: "platform",
    group: "Platforms",
    question: "Which platform is best for my website?",
    answer:
      "It depends on how your team works. If you want maximum speed, custom interactions and full control, we build in Next.js and React. If your team prefers visual editing without touching code, Webflow, WordPress, Wix or Squarespace are great options — we choose based on your workflow, not habit.",
  },
  {
    id: "cost",
    group: "Pricing and timelines",
    question: "How much does a website cost?",
    answer:
      "Every project is scoped with a clear, fixed price based on deliverables and timeline. Focused landing pages typically start from $500–$1,000, full multi-page websites range from $1,000–$5,000, and custom ecosystems are $5,000+. Message us with your goals and we will send a clear breakdown within 24 hours.",
  },
  {
    id: "post-launch",
    group: "Support",
    question: "What happens after launch?",
    answer:
      "Every build includes a 30-day post-launch warranty for fixes and adjustments, plus recorded video guides so your team can update content confidently. Ongoing retainers are also available.",
  },
];
