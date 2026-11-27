export interface UpworkReview {
  kind: "upwork";
  id: string;
  projectTitle: string;
  platform: "Upwork";
  rating: 5.0;
  dateRange: string;
  review: string;
}

export interface DirectTestimonial {
  kind: "direct";
  id: string;
  clientName: string;
  projectTitle: string;
  platform: string;
  review: string;
  reviewOriginalLanguage?: string;
  note?: string;
}

export type ReviewItem = UpworkReview | DirectTestimonial;

export const reviewsData: ReviewItem[] = [
  {
    kind: "upwork",
    id: "upwork-ai-short-form",
    projectTitle: "AI Video Creator Needed for Short-Form Videos",
    platform: "Upwork",
    rating: 5.0,
    dateRange: "Sept 30 – Oct 1, 2026",
    review:
      "He did a great job with the AI video project. He understood what I wanted, was open to my feedback, and made the necessary adjustments. The final video came out really well, and I'm happy with the result. I'd definitely work with him again.",
  },
  {
    kind: "upwork",
    id: "upwork-cinematic-5min",
    projectTitle: "AI Video Creator Needed for a 5-Minute Cinematic Video",
    platform: "Upwork",
    rating: 5.0,
    dateRange: "Sept 15 – Sept 18, 2026",
    review:
      "Great work on the 5-minute Korean cinematic video. Professional, creative, and delivered exactly what I needed. Highly recommended!",
  },
  {
    kind: "upwork",
    id: "upwork-5-ai-videos",
    projectTitle: "AI Video Creator Needed to Create 5 High-Quality AI Videos",
    platform: "Upwork",
    rating: 5.0,
    dateRange: "Sept 11 – Sept 12, 2026",
    review:
      "I'm really happy with the skincare product ad. He understood what I wanted and the final result came out really nice. I'm impressed with the quality of the video and would be happy to work with him again.",
  },
  {
    kind: "direct",
    id: "younes-veltrix",
    clientName: "Younes",
    projectTitle: "VELTRIX — AI Video Advertisement Production",
    platform: "Direct",
    review:
      "Thank you, brother. I enjoyed working with you. You did your best, you didn't give up, and you kept your promise! Thank you, and yes, why not collaborate again in the future!",
    reviewOriginalLanguage:
      "Merci frère. J'ai pris du plaisir à travailler avec toi. Tu as fait de ton mieux, tu n'as pas abandonné et tu as tenu ta promesse\u00a0! Merci à toi et oui, pourquoi pas collaborer à nouveau dans le futur\u00a0!",
    note: "Private client message — shared with permission.",
  },
];
