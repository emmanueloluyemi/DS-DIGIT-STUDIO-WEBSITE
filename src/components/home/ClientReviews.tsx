"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { reviewsData, type ReviewItem } from "@/data/reviews";
import { siteConfig } from "@/data/site";

/** Five filled crimson stars for verified Upwork ratings */
function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5 fill-accent-bright text-accent-bright"
        />
      ))}
    </div>
  );
}

/** Upwork pill badge */
function UpworkBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg border border-border font-mono text-[10px] uppercase tracking-widest text-text-muted">
      <span className="w-1.5 h-1.5 rounded-full bg-[#6fda44] shrink-0" />
      Upwork · Verified
    </span>
  );
}

/** Direct feedback badge — no stars, no platform label */
function DirectBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg border border-border font-mono text-[10px] uppercase tracking-widest text-text-muted">
      <span className="w-1.5 h-1.5 rounded-full bg-accent-bright shrink-0" />
      Client feedback
    </span>
  );
}

function UpworkReviewCard({ item }: { item: Extract<ReviewItem, { kind: "upwork" }> }) {
  return (
    <div className="flex flex-col gap-5 p-6 sm:p-8 rounded-2xl bg-bg border border-border hover:border-accent-bright/40 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <UpworkBadge />
        <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
          {item.dateRange}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <StarRow count={5} />
        <p className="font-mono text-[10px] text-accent-bright tracking-widest uppercase mt-0.5">
          5.0 / 5.0
        </p>
      </div>

      <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
        &ldquo;{item.review}&rdquo;
      </p>

      <div className="pt-3 border-t border-border">
        <p className="font-mono text-[11px] text-text-muted uppercase tracking-wider leading-snug">
          {item.projectTitle}
        </p>
      </div>
    </div>
  );
}

function DirectTestimonialCard({
  item,
}: {
  item: Extract<ReviewItem, { kind: "direct" }>;
}) {
  return (
    <div className="flex flex-col gap-5 p-6 sm:p-8 rounded-2xl bg-bg border border-border hover:border-accent-bright/40 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DirectBadge />
        <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
          {item.clientName}
        </span>
      </div>

      {/* English translation as primary */}
      <p className="font-body text-sm sm:text-base text-text-secondary leading-relaxed">
        &ldquo;{item.review}&rdquo;
      </p>

      {/* Original French as secondary, clearly labelled */}
      {item.reviewOriginalLanguage && (
        <div className="pt-3 border-t border-border flex flex-col gap-1">
          <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
            Original (French)
          </p>
          <p className="font-body text-xs text-text-muted italic leading-relaxed">
            &ldquo;{item.reviewOriginalLanguage}&rdquo;
          </p>
        </div>
      )}

      <div className="pt-3 border-t border-border">
        <p className="font-mono text-[11px] text-text-muted uppercase tracking-wider leading-snug">
          {item.projectTitle}
        </p>
        {item.note && (
          <p className="font-mono text-[10px] text-text-muted mt-1 opacity-60">
            {item.note}
          </p>
        )}
      </div>
    </div>
  );
}

export function ClientReviews() {
  const upworkReviews = reviewsData.filter(
    (r): r is Extract<ReviewItem, { kind: "upwork" }> => r.kind === "upwork"
  );
  const directItems = reviewsData.filter(
    (r): r is Extract<ReviewItem, { kind: "direct" }> => r.kind === "direct"
  );

  return (
    <section className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 bg-surface border-b border-border">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
              CLIENT FEEDBACK
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-text">
              Good work speaks.
              <br />
              <span className="text-accent-bright">Great clients confirm it.</span>
            </h2>
            <p className="font-body text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              Every project is an opportunity to create something meaningful. Here is what clients
              have said about working with us.
            </p>
          </div>

          <a
            href={siteConfig.contact.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright transition-colors"
          >
            <span>View Upwork Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Upwork reviews — 3-column responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {upworkReviews.map((item) => (
            <UpworkReviewCard key={item.id} item={item} />
          ))}
        </div>

        {/* Direct testimonials — full-width, visually distinct */}
        {directItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {directItems.map((item) => (
              <DirectTestimonialCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
