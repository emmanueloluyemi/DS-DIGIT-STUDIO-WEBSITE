"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Lock } from "lucide-react";
import { projectsData, ProjectItem } from "@/data/projects";
import { useMotion } from "@/components/providers/MotionProvider";
import { ProceduralArt } from "@/components/ui/ProceduralArt";

gsap.registerPlugin(ScrollTrigger);

const toneClasses: Record<ProjectItem["tone"], string> = {
  crimson: "bg-[#8B0D1A] text-[#F5F2ED]",
  offwhite: "bg-[#F5F2ED] text-[#0B0B0B]",
  black: "bg-[#0B0B0B] text-[#F5F2ED]",
  "deep-crimson": "bg-[#3B060D] text-[#F5F2ED]",
  "warm-grey": "bg-[#262220] text-[#F5F2ED]",
};

export function SelectedWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, navigateWithWipe } = useMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const cases = container.querySelectorAll<HTMLElement>(".flood-case");

      cases.forEach((caseEl, idx) => {
        const tiltDir = idx % 2 === 0 ? 1 : -1;
        const mediaCard = caseEl.querySelector<HTMLElement>(".case-media-card");
        const titleEl = caseEl.querySelector<HTMLElement>(".case-title");
        const innerImg = caseEl.querySelector<HTMLElement>(".case-inner-media");

        if (mediaCard) {
          gsap.fromTo(
            mediaCard,
            { rotate: 6 * tiltDir, y: 120, scale: 0.9 },
            {
              rotate: 0,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: caseEl,
                start: "top 90%",
                end: "top 20%",
                scrub: 1,
              },
            }
          );
        }

        if (titleEl) {
          gsap.fromTo(
            titleEl,
            { rotate: -4 * tiltDir, xPercent: -8 * tiltDir },
            {
              rotate: 0,
              xPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: caseEl,
                start: "top 90%",
                end: "top 20%",
                scrub: 1,
              },
            }
          );
        }

        if (innerImg) {
          gsap.fromTo(
            innerImg,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: caseEl,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  const featuredProjects = projectsData.slice(0, 3);

  return (
    <section ref={containerRef} className="relative w-full">
      {/* Section Header */}
      <div className="bg-surface py-16 px-5 sm:px-8 lg:px-14 border-b border-border">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
              03 / Selected Work
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-text mt-2">
              Work that speaks for itself.
            </h2>
            <p className="font-body text-sm sm:text-base text-text-secondary mt-3 max-w-xl leading-relaxed">
              A selection of creative and digital work shaped by ideas, thoughtful execution and attention to detail.
            </p>
          </div>
          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              navigateWithWipe("/work");
            }}
            className="font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright transition-colors inline-flex items-center gap-2"
          >
            <span>View full archive ({projectsData.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Full-Screen Colour-Flood Cases */}
      {featuredProjects.map((project, idx) => (
        <article
          key={project.slug}
          className={`flood-case relative min-h-[100svh] w-full flex items-center py-24 px-5 sm:px-8 lg:px-14 overflow-hidden ${toneClasses[project.tone]}`}
        >
          <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              className={`lg:col-span-6 flex flex-col gap-6 ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
                <span className="px-3 py-1 rounded-full bg-current/10 font-semibold">
                  Case {project.number} • {project.category}
                </span>
                {project.isConcept && (
                  <span className="px-3 py-1 rounded-full border border-current/25">
                    Studio Concept
                  </span>
                )}
                {project.isNda && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-current/25">
                    <Lock className="w-3 h-3" />
                    Protected Under NDA
                  </span>
                )}
              </div>

              <h3 className="case-title font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.95]">
                {project.title}
              </h3>

              <p className="font-body text-base sm:text-xl opacity-85 max-w-lg leading-relaxed">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-current/10 font-mono text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={`/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithWipe(`/work/${project.slug}`);
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-current/15 hover:bg-current/25 font-mono text-xs uppercase tracking-wider font-semibold transition-all"
                >
                  <span>View case study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div
              className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
            >
              <a
                href={`/work/${project.slug}`}
                data-cursor="Open case"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithWipe(`/work/${project.slug}`);
                }}
                className="case-media-card block w-full aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl border border-current/15 relative"
              >
                <div className="case-inner-media w-full h-[116%] -mt-[8%]">
                  <ProceduralArt
                    tone={project.tone}
                    title={project.title}
                    subtitle={project.year}
                    imageUrl={project.posterImage}
                    videoUrl={project.video}
                  />
                </div>
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
