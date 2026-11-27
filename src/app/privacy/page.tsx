import React from "react";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Privacy Policy",
  description: "Plain-English privacy policy for Digit Studio.",
};

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-36 pb-24 flex flex-col gap-6">
      <span className="font-mono text-xs text-accent-bright uppercase tracking-widest">
        Legal / Plain English
      </span>
      <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-text">
        Privacy Policy
      </h1>
      <p className="font-body text-base text-text-secondary leading-relaxed">
        Digit Studio respects your privacy. When you submit an enquiry through our contact form, we collect your name, email address, and project details solely to respond to your request.
      </p>
      <p className="font-body text-base text-text-secondary leading-relaxed">
        We never sell, rent, or share your information with third-party marketers. Theme and reduced-motion preferences are stored locally in your browser via localStorage.
      </p>
      <p className="font-body text-base text-text-secondary leading-relaxed">
        To request deletion of any correspondence, email{" "}
        <a href={`mailto:${siteConfig.contact.email}`} className="text-accent-bright underline">
          {siteConfig.contact.email}
        </a>
        .
      </p>
    </article>
  );
}
