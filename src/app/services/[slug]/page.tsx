import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { ContactSection } from "@/components/home/ContactSection";
import { ProceduralArt } from "@/components/ui/ProceduralArt";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const related =
    projectsData.find((p) => p.slug === service.relatedProjectSlug) || projectsData[0];

  return (
    <div className="w-full pt-28">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-20 border-b border-border">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-accent-bright mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Services</span>
        </Link>

        <span className="block font-mono text-xs text-accent-bright uppercase tracking-[0.14em] mb-3">
          Discipline {service.number}
        </span>
        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.92] text-5xl sm:text-7xl text-text max-w-4xl">
          {service.title}
        </h1>
        <p className="font-body text-lg sm:text-2xl text-text-secondary max-w-3xl mt-6 leading-relaxed">
          {service.summary}
        </p>

        <div className="flex flex-wrap gap-2 mt-8">
          {service.tools.map((tool) => (
            <span
              key={tool}
              className="px-3.5 py-1.5 rounded-full bg-surface border border-border font-mono text-xs text-text"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* What's Included & How It Works */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 border-b border-border grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 p-8 rounded-2xl bg-surface border border-border">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-text mb-6">
            What&apos;s Included
          </h2>
          <ul className="flex flex-col gap-3.5">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3 font-body text-base text-text-secondary">
                <span className="w-2 h-2 rounded-full bg-accent-bright mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 p-8 rounded-2xl bg-surface border border-border">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-text mb-6">
            How It Works
          </h2>
          <ol className="flex flex-col gap-4">
            {service.howItWorks.map((step, i) => (
              <li key={i} className="flex items-start gap-4 font-body text-base text-text-secondary">
                <span className="font-mono text-xs font-bold text-accent-bright mt-1">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related Case */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-widest">
          Related Work
        </span>
        <Link
          href={`/work/${related.slug}`}
          data-cursor="Open case"
          className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors group"
        >
          <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden">
            <ProceduralArt
              tone={related.tone}
              title={related.title}
              subtitle={related.year}
              imageUrl={related.posterImage}
              videoUrl={related.video}
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs text-text-muted uppercase">
              {related.category} • {related.isConcept ? "Studio Concept" : "Protected Under NDA"}
            </span>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-text group-hover:text-accent-bright transition-colors">
              {related.title}
            </h3>
            <p className="font-body text-base text-text-secondary">{related.tagline}</p>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-bright">
              <span>View case study</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </section>

      {/* Service FAQ */}
      {service.faq.length > 0 && (
        <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20">
          <h2 className="font-display font-bold text-3xl text-text mb-8">
            Questions about {service.title}
          </h2>
          <div className="flex flex-col gap-4">
            {service.faq.map((f) => (
              <div key={f.q} className="p-6 rounded-2xl bg-surface border border-border">
                <h3 className="font-display font-semibold text-lg text-text">{f.q}</h3>
                <p className="font-body text-sm text-text-secondary mt-2 leading-relaxed">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <ContactSection />
    </div>
  );
}
