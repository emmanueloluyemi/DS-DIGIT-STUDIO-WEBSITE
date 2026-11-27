"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronDown, ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { useMotion } from "@/components/providers/MotionProvider";
import { ProceduralArt } from "@/components/ui/ProceduralArt";

export function ServicesAccordion() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const quickRot = useRef<gsap.QuickToFunc | null>(null);
  const lastX = useRef(0);

  const { reducedMotion, navigateWithWipe } = useMotion();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setIsPointer(fine);
    if (!fine || reducedMotion || !previewRef.current) return;

    const el = previewRef.current;
    quickX.current = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    quickY.current = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    quickRot.current = gsap.quickTo(el, "rotation", { duration: 0.4, ease: "power3" });
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPointer || reducedMotion || !quickX.current || !quickY.current || !quickRot.current) return;
    const vx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const clampedRot = Math.max(-12, Math.min(12, vx * 0.02 * 10));
    quickX.current(e.clientX + 24);
    quickY.current(e.clientY + 24);
    quickRot.current(clampedRot);
  };

  const handleRowEnter = (idx: number) => {
    setHoveredIndex(idx);
    if (!isPointer || reducedMotion || !previewRef.current) return;
    gsap.to(previewRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleListLeave = () => {
    setHoveredIndex(null);
    if (!isPointer || reducedMotion || !previewRef.current) return;
    gsap.to(previewRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.25,
      ease: "power2.in",
      overwrite: "auto",
    });
  };

  const previewService = hoveredIndex !== null ? servicesData[hoveredIndex] : servicesData[0];

  return (
    <section className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 bg-bg border-b border-border">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
              02 / Creative &amp; Digital Index
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-text">
              Services
            </h2>
          </div>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              navigateWithWipe("/services");
            }}
            className="font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright transition-colors inline-flex items-center gap-2"
          >
            <span>Explore all services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Numbered Accordion List */}
        <div
          ref={listRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleListLeave}
          className="flex flex-col border-t border-border"
        >
          {servicesData.map((service, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={service.id}
                onMouseEnter={() => handleRowEnter(idx)}
                className="border-b border-border transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                  className="w-full py-7 sm:py-9 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="font-mono text-xs sm:text-sm text-accent-bright font-bold">
                      {service.number}
                    </span>
                    <span className="font-display font-bold text-2xl sm:text-4xl text-text group-hover:text-accent-bright transition-colors">
                      {service.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden lg:inline font-mono text-xs text-text-muted max-w-xs truncate">
                      {service.shortTagline}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-accent-bright" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Accordion Body */}
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 pl-0 sm:pl-14">
                      <div className="lg:col-span-7 flex flex-col gap-5">
                        <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed">
                          {service.summary}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.included.map((item, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 font-body text-sm text-text"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-accent-bright mt-2 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-2">
                          <a
                            href={`/services/${service.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateWithWipe(`/services/${service.slug}`);
                            }}
                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-bright hover:underline"
                          >
                            <span>View details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Inline preview on touch / small screens */}
                      <div className="lg:hidden h-48 rounded-2xl overflow-hidden border border-border">
                        <ProceduralArt
                          tone={service.tone}
                          title={service.title}
                          subtitle={service.number}
                          imageUrl={service.image}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cursor-Following Preview Card (360x240, rounded 16px, desktop pointer) */}
      {isPointer && !reducedMotion && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className="fixed top-0 left-0 w-[360px] h-[240px] rounded-[16px] overflow-hidden pointer-events-none z-40 opacity-0 scale-80 shadow-2xl border border-border"
        >
          <ProceduralArt
            tone={previewService.tone}
            title={previewService.title}
            subtitle={previewService.number}
            imageUrl={previewService.image}
            className="transition-opacity duration-250"
          />
        </div>
      )}
    </section>
  );
}
