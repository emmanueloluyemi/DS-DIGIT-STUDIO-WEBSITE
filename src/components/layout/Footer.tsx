"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/data/site";
import { useMotion } from "@/components/providers/MotionProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

const WATERMARK_LETTERS = "DIGIT STUDIO".split("");

export function Footer() {
  const { reducedMotion, toggleReducedMotion, navigateWithWipe } = useMotion();
  const { theme } = useTheme();
  const watermarkRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [year, setYear] = useState(2025);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
    setIsTouch(!window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const el = watermarkRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: -3 },
        {
          xPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    });

    const onMove = (e: MouseEvent) => {
      const offset = (e.clientX / window.innerWidth - 0.5) * 18;
      gsap.to(el, { x: offset, duration: 0.8, ease: "power2.out", overwrite: "auto" });
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
    };
  }, [reducedMotion]);

  const navLink = (href: string, label: string) => (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        navigateWithWipe(href);
      }}
      className="hover:text-accent-bright transition-colors"
    >
      {label}
    </a>
  );

  return (
    <footer
      id="site-footer"
      className="relative z-10 w-full bg-surface border-t border-border pt-20 pb-8 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Row: Wordmark, Navigation, Direct Contact, Location */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-border">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#faf8f5] p-1 ring-1 ring-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={siteConfig.logoUrl}
                  alt="Digit Studio official DS logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-mono font-bold text-sm tracking-[0.22em] text-text uppercase">
                {siteConfig.brand}
              </span>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-text max-w-md leading-tight">
              {siteConfig.tagline}
            </p>
            <p className="font-body text-sm text-text-secondary max-w-md leading-relaxed">
              {siteConfig.locationLine}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 font-mono text-xs text-text-secondary">
            <span className="text-text-muted uppercase tracking-widest mb-1">Navigation</span>
            {navLink("/", "Studio")}
            {navLink("/work", "Selected Work")}
            {navLink("/services", "Capabilities")}
            {navLink("/process", "Our Approach")}
            {navLink("/about", "About")}
            {navLink("/faq", "FAQ")}
            {navLink("/contact", "Start a Project")}
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5 font-mono text-xs text-text-secondary">
            <span className="text-text-muted uppercase tracking-widest mb-1">Direct Contact</span>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-accent-bright transition-colors font-semibold"
            >
              WhatsApp: {siteConfig.contact.whatsappDisplay} ↗
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hover:text-accent-bright transition-colors"
            >
              {siteConfig.contact.email} ↗
            </a>
            <a
              href={siteConfig.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-bright transition-colors"
            >
              LinkedIn / emmanueloluyemi ↗
            </a>
            <a
              href={siteConfig.contact.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-bright transition-colors"
            >
              Upwork (100% Job Success • 5★) ↗
            </a>
            <a
              href={siteConfig.contact.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-bright transition-colors"
            >
              Fiverr Channel ↗
            </a>
            {siteConfig.contact.instagramUrl && (
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-bright transition-colors"
              >
                Instagram ↗
              </a>
            )}
          </div>
        </div>

        {/* Middle Contact Prompt */}
        <div className="py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-border">
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-text">
              Have something in mind? Message Emmanuel directly.
            </p>
            <p className="font-body text-sm text-text-secondary mt-1">
              No account managers. Reply under 2 hours during Africa (WAT) hours.
            </p>
          </div>
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-[#F5F2ED] font-mono text-xs uppercase tracking-wider font-semibold transition-colors shrink-0"
          >
            Say hi on WhatsApp ↗
          </a>
        </div>

        {/* Bottom Legal, Reduce Motion Toggle & Credits */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-text-muted">
          <div>© {year} DIGIT STUDIO. ALL RIGHTS RESERVED.</div>
          <div className="flex flex-wrap items-center gap-5">
            {navLink("/privacy", "Privacy Policy")}
            {navLink("/terms", "Terms")}
            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              className="px-3 py-1.5 rounded-full border border-border hover:border-accent-bright text-text transition-colors cursor-pointer"
            >
              Reduce motion: {reducedMotion ? "ON" : "OFF"}
            </button>
            <span>Founder-led by {siteConfig.founder}</span>
          </div>
        </div>
      </div>

      {/* Giant Cropped DIGIT STUDIO Watermark */}
      <div
        className="w-full overflow-hidden select-none pt-6 px-4"
        onMouseMove={(e) => {
          if (reducedMotion || isTouch) return;
          const crimson = theme === "dark" ? "#E63946" : "#8B0D1A";
          letterRefs.current.forEach((span) => {
            if (!span) return;
            const rect = span.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
            const radius = 220;
            if (dist < radius) {
              const strength = 1 - dist / radius;
              span.style.color = crimson;
              span.style.opacity = String(0.55 + strength * 0.45);
            } else {
              span.style.color = "var(--watermark)";
              span.style.opacity = "1";
            }
          });
        }}
        onMouseLeave={() => {
          letterRefs.current.forEach((span) => {
            if (!span) return;
            span.style.color = "var(--watermark)";
            span.style.opacity = "1";
          });
        }}
      >
        <div
          ref={watermarkRef}
          className={`font-display font-extrabold uppercase text-[12.4vw] leading-[0.9] tracking-tighter text-center whitespace-nowrap -mb-[1.8vw] ${
            isTouch && !reducedMotion ? "wordmark-touch-shimmer" : ""
          }`}
          style={{ color: "var(--watermark)" }}
        >
          {WATERMARK_LETTERS.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              className="inline-block transition-[color,opacity] duration-300 ease-out"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
