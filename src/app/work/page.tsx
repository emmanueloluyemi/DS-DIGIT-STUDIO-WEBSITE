"use client";

import React, { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { projectsData, ProjectCategory } from "@/data/projects";
import { ProceduralArt } from "@/components/ui/ProceduralArt";
import { useMotion } from "@/components/providers/MotionProvider";
import { ContactSection } from "@/components/home/ContactSection";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Branding",
  "Web",
  "AI Video",
  "Social",
  "Content",
];

export default function WorkPage() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const { navigateWithWipe } = useMotion();

  const visible =
    active === "All"
      ? projectsData
      : projectsData.filter(
          (p) =>
            p.category === active ||
            p.tags.some((t) => t.toLowerCase().includes(active.toLowerCase()))
        );

  return (
    <div className="w-full pt-28">
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-16">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          01 / Work &amp; Archive
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
          <h1 className="lg:col-span-8 font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text">
            Selected Work
          </h1>
          <p className="lg:col-span-4 font-body text-base sm:text-lg text-text-secondary">
            Studio concepts are clearly labelled. Confidential client engagements are protected under NDA and available privately on request.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mt-10">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                active === f
                  ? "bg-accent text-[#F5F2ED] border-accent-bright font-semibold"
                  : "bg-surface border-border text-text-secondary hover:border-accent-bright/50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-24">
        {visible.length === 0 ? (
          <div className="p-12 rounded-2xl bg-surface border border-border text-center">
            <p className="font-display text-2xl font-bold text-text">
              More {active} work available on request.
            </p>
            <p className="font-body text-sm text-text-secondary mt-2">
              Some client deliverables in this category are under NDA — reach out to Emmanuel for a private walkthrough.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {visible.map((project, idx) => {
              const isWide = idx % 3 === 0;
              return (
                <article
                  key={project.slug}
                  className={`${
                    isWide ? "md:col-span-12" : "md:col-span-6"
                  } group rounded-2xl bg-surface border border-border overflow-hidden hover:border-accent-bright/50 transition-all`}
                >
                  <a
                    href={`/work/${project.slug}`}
                    data-cursor="Open case"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateWithWipe(`/work/${project.slug}`);
                    }}
                    className={`grid grid-cols-1 ${
                      isWide ? "lg:grid-cols-12" : ""
                    } items-center`}
                  >
                    <div
                      className={`${
                        isWide ? "lg:col-span-7 aspect-[16/9]" : "aspect-[16/10]"
                      } w-full overflow-hidden`}
                    >
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-700">
                        <ProceduralArt
                          tone={project.tone}
                          title={project.title}
                          subtitle={project.year}
                          imageUrl={project.posterImage}
                          videoUrl={project.video}
                        />
                      </div>
                    </div>

                    <div
                      className={`${
                        isWide ? "lg:col-span-5" : ""
                      } p-6 sm:p-8 flex flex-col justify-between gap-5`}
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className="text-accent-bright font-semibold">
                          {project.number} • {project.category}
                        </span>
                        {project.isConcept && (
                          <span className="px-2.5 py-0.5 rounded-full bg-bg border border-border text-text-secondary">
                            Studio Concept
                          </span>
                        )}
                        {project.isNda && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-bg border border-border text-text-secondary">
                            <Lock className="w-3 h-3" />
                            Protected Under NDA
                          </span>
                        )}
                      </div>

                      <div>
                        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-text group-hover:text-accent-bright transition-colors">
                          {project.title}
                        </h2>
                        <p className="font-body text-sm sm:text-base text-text-secondary mt-3 leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border font-mono text-xs uppercase tracking-wider text-text">
                        <span>Open case study</span>
                        <ArrowUpRight className="w-4 h-4 text-accent-bright group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <ContactSection />
    </div>
  );
}
