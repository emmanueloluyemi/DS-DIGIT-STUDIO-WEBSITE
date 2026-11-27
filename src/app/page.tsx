"use client";

import React, { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesAccordion } from "@/components/home/ServicesAccordion";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { FounderSection } from "@/components/home/FounderSection";
import { ClientReviews } from "@/components/home/ClientReviews";
import { ToolsMarquee } from "@/components/home/ToolsMarquee";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ContactSection } from "@/components/home/ContactSection";
import {
  CountUpNumber,
  ScrollDivider,
  WordScrubReveal,
} from "@/components/motion/MotionPrimitives";
import { statsData } from "@/data/stats";
import { faqData } from "@/data/faq";
import { ProceduralArt } from "@/components/ui/ProceduralArt";
import { useMotion } from "@/components/providers/MotionProvider";

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { navigateWithWipe } = useMotion();

  const homeFaqs = faqData.slice(0, 5);

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero (100vh + 3D Crimson Emblem + Founder Welcome) */}
      <HeroSection />

      {/* 2. Intro Statement ("WHO WE ARE") */}
      <section className="relative w-full py-28 lg:py-40 px-5 sm:px-8 lg:px-14 bg-surface border-b border-border">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
              THE STUDIO
            </span>
            <ScrollDivider />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <WordScrubReveal
                text="Creativity with a purpose. Technology with direction."
                className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-text leading-[1.08]"
              />
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed">
                We bring together design, technology and creative thinking to help businesses communicate better, build stronger brands and create meaningful digital experiences.
              </p>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                From the first idea to the final execution, our focus is on creating work that looks intentional, functions effectively and makes a difference.
              </p>
              <div className="h-44 rounded-2xl overflow-hidden border border-border">
                <ProceduralArt
                  tone="crimson"
                  title="DIGIT STUDIO"
                  subtitle="AFRICA • WORLDWIDE"
                  imageUrl="/images/service_custom_rd_1795740589157.jpg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 02 Creative & Digital Index (Services Accordion + Floating Preview) */}
      <ServicesAccordion />

      {/* 4. 03 Selected Work (Full-Screen Colour-Flood Cases) */}
      <SelectedWorkSection />

      {/* 5. Client Reviews */}
      <ClientReviews />

      {/* 6. 04 Founder (HUMANS-style) */}
      <FounderSection />

      {/* 6. 05 Stats (4 Count-Up Proof Cards) */}
      <section className="relative w-full py-24 lg:py-32 px-5 sm:px-8 lg:px-14 bg-surface border-b border-border">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
            05 / THE STUDIO IN NUMBERS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsData.map((stat) => (
              <div
                key={stat.id}
                className="p-8 rounded-2xl bg-bg border border-border hover:border-accent-bright/45 transition-colors flex flex-col gap-2"
              >
                <div className="font-display font-extrabold text-5xl sm:text-6xl text-accent-bright tracking-tight">
                  <CountUpNumber
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </div>
                <div className="font-display font-bold text-xl text-text mt-1">
                  {stat.label}
                </div>
                <p className="font-body text-sm text-text-secondary leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Tools Marquee (Opposite Theme Band, Velocity Reactive) */}
      <ToolsMarquee />

      {/* 8. CRAFT IN MOTION Contrasting Band */}
      <section className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 overflow-hidden bg-[#F5F2ED] text-[#0B0B0B] dark:bg-[#F5F2ED] dark:text-[#0B0B0B] [html:not(.dark)_&]:bg-[#0B0B0B] [html:not(.dark)_&]:text-[#F5F2ED]">
        <div className="max-w-[1440px] mx-auto text-center flex flex-col items-center gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B0D1A] dark:text-[#8B0D1A] [html:not(.dark)_&]:text-[#E63946] font-bold">
            06 / CREATIVE TECHNOLOGY
          </span>
          <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.92] text-[10vw] sm:text-[7.5vw] lg:text-[6.5vw]">
            Beyond the Static
            <br />
            Design That Moves
          </h2>
          <p className="font-body text-base sm:text-xl opacity-80 max-w-2xl leading-relaxed">
            Nothing is static. Every surface, transition, and line of type responds to human presence while staying fast and effortless to read.
          </p>
        </div>
      </section>

      {/* 9. 06 How Projects Move (Process with Crimson Progress Line) */}
      <ProcessSection />

      {/* 10. 07 FAQ Accordion */}
      <section className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 bg-surface border-b border-border">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
                08 / QUESTIONS &amp; ANSWERS
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-text mt-2">
                Everything You Need to Know
              </h2>
            </div>
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                navigateWithWipe("/faq");
              }}
              className="font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright inline-flex items-center gap-2"
            >
              <span>All questions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-col gap-3">
            {homeFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-bg border border-border hover:border-accent-bright/45 transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-semibold text-lg sm:text-xl text-text">
                      {item.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 text-accent-bright shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOpen ? "rotate-45" : "rotate-0"
                        }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 font-body text-sm sm:text-base text-text-secondary leading-relaxed border-t border-border pt-4">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Start Your Project (Contact) */}
      <ContactSection />
    </div>
  );
}
