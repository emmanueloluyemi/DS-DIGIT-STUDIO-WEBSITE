export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
  isPlaceholder?: boolean;
}

export const statsData: StatItem[] = [
  {
    id: "experience",
    value: 3,
    suffix: "+",
    label: "Years of Craft",
    detail: "Hands-on design, development, and visual storytelling.",
  },
  {
    id: "upwork-jss",
    value: 100,
    suffix: "%",
    label: "Job Success",
    detail: "Verified Top-Rated standing on Upwork with consistent delivery.",
  },
  {
    id: "rating",
    value: 5.0,
    suffix: " ★",
    decimals: 1,
    label: "Client Rating",
    detail: "5-star rating across completed international projects.",
  },
  {
    // PLACEHOLDER: Replace with your real 4th metric (e.g. response time, shipped projects, countries)
    id: "response-time",
    value: 2,
    prefix: "< ",
    suffix: "h",
    label: "Initial Reply",
    detail: "Direct founder response on WhatsApp & email (editable placeholder stat).",
    isPlaceholder: true,
  },
];
