"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { processData } from "@/data/process";
import { useMotion } from "@/components/providers/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, navigateWithWipe } = useMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const progress = progressRef.current;
    if (!section || !progress || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll(".process-card"),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 bg-bg border-b border-border"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
              06 / How Projects Move
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-text mt-2">
              A clear process. Thoughtful execution.
            </h2>
          </div>
          <a
            href="/process"
            onClick={(e) => {
              e.preventDefault();
              navigateWithWipe("/process");
            }}
            className="font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright transition-colors inline-flex items-center gap-2"
          >
            <span>Full process breakdown</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Crimson Scroll Progress Line */}
        <div className="w-full h-[2px] bg-border overflow-hidden rounded-full">
          <div
            ref={progressRef}
            className="w-full h-full bg-accent-bright origin-left shadow-[0_0_12px_#E63946]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processData.map((step) => (
            <div
              key={step.number}
              className="process-card p-8 rounded-2xl bg-surface border border-border hover:border-accent-bright/45 transition-colors flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-lg font-bold text-accent-bright">{step.number}</span>
                <span className="text-text-muted uppercase tracking-wider">{step.duration}</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-text mb-2">{step.title}</h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed">
                  {step.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
