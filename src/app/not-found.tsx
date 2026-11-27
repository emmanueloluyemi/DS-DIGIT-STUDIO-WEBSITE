import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <section className="min-h-[85vh] w-full flex flex-col items-center justify-center px-5 text-center pt-20">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bright mb-4">
        [ 404 / Off the grid ]
      </span>
      <h1 className="font-display font-extrabold text-[22vw] sm:text-[14vw] leading-[0.85] tracking-tighter text-text select-none animate-pulse">
        404
      </h1>
      <p className="font-body text-base sm:text-xl text-text-secondary max-w-md mt-6">
        That page doesn&apos;t exist — but Emmanuel is still one tap away.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-surface border border-border hover:border-accent-bright font-mono text-xs uppercase tracking-wider text-text transition-colors"
        >
          Back Home
        </Link>
        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-[#F5F2ED] font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
        >
          Message Emmanuel ↗
        </a>
      </div>
    </section>
  );
}
