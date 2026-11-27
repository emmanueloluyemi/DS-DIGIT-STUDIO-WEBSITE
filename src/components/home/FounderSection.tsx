"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useMotion } from "@/components/providers/MotionProvider";
import { MagneticButton, WordScrubReveal } from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const valuePoints = [
  {
    number: "01",
    label: "Direct access, no gatekeepers",
  },
  {
    number: "02",
    label: "Details that matter",
  },
  {
    number: "03",
    label: "Your success comes first",
  },
];

const storyParagraphs = [
  "I build brands and websites for one reason: I want to see your business succeed. Not just look good, but win clients, build trust and grow.",
  "Every project starts with a real conversation, usually on WhatsApp, where I learn your business, your customers and what success looks like for you. Then I take care of the details most people skip: the spacing, the speed, the wording and the small touches that make a brand feel trustworthy.",
  "I stay close from the first idea to launch day and after it. You always know where your project stands, you can reach me directly, and I don't stop until you are genuinely happy with the result.",
  "Based in Africa, working with clients worldwide.",
];

export function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion, navigateWithWipe } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".founder-value-item",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".founder-values-row",
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 lg:py-40 px-5 sm:px-8 lg:px-14 bg-bg border-b border-border overflow-hidden"
    >
      {/* Large soft crimson glow behind the editorial layout (subtle in both light and dark modes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[620px] h-[620px] rounded-full blur-[110px] opacity-25 dark:opacity-12"
        style={{
          background:
            "radial-gradient(circle, rgba(230, 57, 70, 0.35) 0%, rgba(139, 13, 26, 0.16) 50%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col gap-12 lg:gap-16">
        {/* Top Row: Section Label & Read Full Story */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
            04 / FOUNDER &amp; HUMANS
          </span>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              navigateWithWipe("/about");
            }}
            className="font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright transition-colors inline-flex items-center gap-2"
          >
            <span>Read full story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Wide Editorial Layout (No Image) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Role, Name, Pull Quote */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
              FOUNDER &amp; CREATIVE TECHNOLOGIST
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-text">
              {siteConfig.founder}
            </h2>
            <div className="pt-4 border-t border-border mt-2">
              <WordScrubReveal
                text="“When my clients win, I win.”"
                className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-accent-bright leading-[1.06]"
              />
            </div>
          </div>

          {/* Right Column: First-Person Story */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {storyParagraphs.map((paragraph, idx) => (
              <WordScrubReveal
                key={idx}
                text={paragraph}
                className={`font-body leading-relaxed ${
                  idx === 0
                    ? "text-xl sm:text-2xl font-medium text-text"
                    : idx === storyParagraphs.length - 1
                      ? "text-base sm:text-lg font-mono text-accent-bright pt-2"
                      : "text-base sm:text-lg text-text-secondary"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Three Short Value Points in a Row */}
        <div className="founder-values-row grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-border">
          {valuePoints.map((point) => (
            <div
              key={point.number}
              className="founder-value-item p-6 rounded-2xl bg-surface border border-border flex items-center gap-4"
            >
              <span className="font-mono text-xs font-bold text-accent-bright">
                {point.number}
              </span>
              <span className="font-display font-bold text-lg sm:text-xl text-text">
                {point.label}
              </span>
            </div>
          ))}
        </div>

        {/* Direct Contact Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton
            href={siteConfig.contact.whatsappUrl}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-[#F5F2ED] font-mono text-xs uppercase tracking-wider font-semibold transition-colors shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp {siteConfig.contact.whatsappDisplay}</span>
          </MagneticButton>

          <MagneticButton
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-surface border border-border hover:border-accent-bright text-text font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <Mail className="w-4 h-4 text-accent-bright" />
            <span>{siteConfig.contact.email}</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
