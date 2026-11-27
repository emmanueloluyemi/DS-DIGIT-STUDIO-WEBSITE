import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProceduralArt } from "@/components/ui/ProceduralArt";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Case Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

const toneBg: Record<string, string> = {
  crimson: "bg-[#8B0D1A] text-[#F5F2ED]",
  offwhite: "bg-[#F5F2ED] text-[#0B0B0B]",
  black: "bg-[#0B0B0B] text-[#F5F2ED]",
  "deep-crimson": "bg-[#3B060D] text-[#F5F2ED]",
  "warm-grey": "bg-[#262220] text-[#F5F2ED]",
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projectsData.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projectsData[index];
  const nextProject = projectsData[(index + 1) % projectsData.length];

  return (
    <div className="w-full pt-24">
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-16">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider mb-4">
          <span className="text-accent-bright font-semibold">
            Case {project.number} • {project.category}
          </span>
          {project.isConcept && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border">
              Studio Concept
            </span>
          )}
          {project.isNda && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border">
              <Lock className="w-3 h-3 text-accent-bright" />
              Protected Under NDA
            </span>
          )}
        </div>

        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text">
          {project.title}
        </h1>
        <p className="font-body text-lg sm:text-2xl text-text-secondary max-w-3xl mt-6 leading-relaxed">
          {project.tagline}
        </p>

        {/* Full-Width Hero Media */}
        <div
          data-cursor="Case"
          className="mt-10 w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-border shadow-2xl"
        >
          <ProceduralArt
            tone={project.tone}
            title={project.title}
            subtitle={project.year}
            imageUrl={project.posterImage}
            videoUrl={project.video}
          />
        </div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
              Status
            </div>
            <div className="font-display font-bold text-lg text-text mt-1">
              {project.isConcept
                ? "Studio Concept"
                : project.isNda
                  ? "Protected Under NDA"
                  : "Client Release"}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
              Year
            </div>
            <div className="font-display font-bold text-lg text-text mt-1">
              {project.year}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
              Category
            </div>
            <div className="font-display font-bold text-lg text-text mt-1">
              {project.category}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
              Direction
            </div>
            <div className="font-display font-bold text-lg text-text mt-1">
              {siteConfig.founder}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-16 border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent-bright mb-3">
                Deliverables
              </h2>
              <ul className="flex flex-col gap-2 font-body text-sm text-text">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-bright" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.isNda && (
              <div className="p-6 rounded-2xl bg-surface border border-border">
                <p className="font-body text-sm text-text-secondary leading-relaxed">
                  Visuals and client metrics for this engagement are protected under NDA. Reach out directly for a private walkthrough.
                </p>
                <a
                  href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                    `Hi Emmanuel, I'd like to request private access to the ${project.title} case study.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-bright hover:underline"
                >
                  <span>Request private walkthrough</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 flex flex-col gap-10">
            <div>
              <h2 className="font-display font-bold text-3xl text-text mb-3">Overview</h2>
              <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed">
                {project.overview}
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl text-text mb-3">The Challenge</h2>
              <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl text-text mb-3">The Approach</h2>
              <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Colour-Flood Transition */}
      <Link
        href={`/work/${nextProject.slug}`}
        data-cursor="Next case"
        className={`block w-full py-24 px-5 sm:px-8 lg:px-14 transition-transform ${toneBg[nextProject.tone]}`}
      >
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest opacity-75">
              Next Project • {nextProject.number}
            </span>
            <h2 className="font-display font-extrabold uppercase tracking-tight text-4xl sm:text-7xl mt-2">
              {nextProject.title}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
            <span>Open Case</span>
            <ArrowRight className="w-5 h-5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
