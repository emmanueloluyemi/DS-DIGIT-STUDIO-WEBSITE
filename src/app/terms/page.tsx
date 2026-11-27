import React from "react";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Terms",
  description: "Plain-English terms of engagement for Digit Studio.",
};

export default function TermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-36 pb-24 flex flex-col gap-6">
      <span className="font-mono text-xs text-accent-bright uppercase tracking-widest">
        Legal / Plain English
      </span>
      <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-text">
        Terms
      </h1>
      <p className="font-body text-base text-text-secondary leading-relaxed">
        All studio work is governed by a clear written scope, milestone schedule, and fixed fee agreed before kickoff.
      </p>
      <p className="font-body text-base text-text-secondary leading-relaxed">
        Upon final milestone payment, full intellectual property rights for bespoke client deliverables transfer unconditionally to you. Studio Concepts displayed in our archive remain the creative property of Digit Studio.
      </p>
      <p className="font-body text-base text-text-secondary leading-relaxed">
        Questions? Email{" "}
        <a href={`mailto:${siteConfig.contact.email}`} className="text-accent-bright underline">
          {siteConfig.contact.email}
        </a>
        .
      </p>
    </article>
  );
}
