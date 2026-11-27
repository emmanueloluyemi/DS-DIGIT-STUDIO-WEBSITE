import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServicesAccordion } from "@/components/home/ServicesAccordion";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: "Services",
  description:
    "Branding & Graphic Design, Web Design & Development, AI Video & Animation, Social Media & Digital Marketing, Content Creation, and custom creative requests.",
};

export default function ServicesPage() {
  return (
    <div className="w-full pt-28">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-12">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          02 / Capabilities
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
          <h1 className="lg:col-span-8 font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text">
            Services &amp; Craft
          </h1>
          <p className="lg:col-span-4 font-body text-base sm:text-lg text-text-secondary">
            Six focused disciplines led directly by Emmanuel Oluyemi. Click any discipline below or open its dedicated breakdown.
          </p>
        </div>
      </section>

      <ServicesAccordion />

      {/* Direct Links to Each Service Page */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20">
        <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted mb-8">
          Service Breakdowns
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              className="group p-8 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-all flex flex-col justify-between gap-6"
            >
              <div>
                <span className="font-mono text-xs text-accent-bright font-bold">
                  {s.number}
                </span>
                <h3 className="font-display font-bold text-2xl text-text mt-2 group-hover:text-accent-bright transition-colors">
                  {s.title}
                </h3>
                <p className="font-body text-sm text-text-secondary mt-3 leading-relaxed">
                  {s.shortTagline}
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text">
                <span>View discipline</span>
                <ArrowRight className="w-3.5 h-3.5 text-accent-bright group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
