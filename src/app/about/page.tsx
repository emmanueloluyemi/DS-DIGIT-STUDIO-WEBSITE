import React from "react";
import { siteConfig } from "@/data/site";
import { toolsRow1, toolsRow2 } from "@/data/tools";
import { ProceduralArt } from "@/components/ui/ProceduralArt";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: "About",
  description:
    "About Digit Studio and founder Emmanuel Oluyemi. Based in Nigeria, working worldwide with team members in the UK and US.",
};

const values = [
  {
    number: "01",
    title: "Human contact first",
    body: "You speak directly with Emmanuel — not an account executive or a ticket queue. Fast replies, plain English, and honest advice.",
  },
  {
    number: "02",
    title: "Motion that feels alive",
    body: "Every interaction has weight, timing, and intention. Motion guides attention and makes digital products feel memorable without slowing them down.",
  },
  {
    number: "03",
    title: "No agency bloat",
    body: "Lean senior execution. When a project needs specialized 3D, motion, or strategy, our UK and US team partners plug in seamlessly.",
  },
  {
    number: "04",
    title: "Radical honesty",
    body: "Studio concepts are labelled as concepts. Confidential client work stays under NDA. No inflated numbers or borrowed logos.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full pt-28">
      {/* Founder Hero */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-24 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          04 / About Digit Studio
        </span>
        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text mt-4 max-w-5xl">
          Direct access.
          <br />
          Zero middle layers.
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-14 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-border">
              <ProceduralArt
                variant="portrait"
                imageUrl={siteConfig.hero.founderMediaUrl}
                title={siteConfig.founder}
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 font-body text-base sm:text-lg text-text-secondary leading-relaxed">
            <p className="font-display text-2xl sm:text-3xl font-bold text-text leading-snug">
              Hi, I&apos;m {siteConfig.founder}. I started Digit Studio so ambitious brands could get high-craft design, engineering, and visual storytelling without traditional agency friction.
            </p>
            <p>
              With 3+ years of hands-on experience across branding, web development, AI video, and digital campaigns, I lead every engagement personally. You talk to the person actually designing your system and shipping your code.
            </p>
            <p>{siteConfig.locationLine}</p>

            {/* Proof Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <a
                href={siteConfig.contact.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                  Upwork Verified
                </div>
                <div className="font-display font-bold text-2xl text-text mt-1">
                  100% Job Success • 5★
                </div>
                <div className="font-body text-xs text-text-muted mt-1">
                  View Upwork profile ↗
                </div>
              </a>
              <a
                href={siteConfig.contact.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                  Fiverr Channel
                </div>
                <div className="font-display font-bold text-2xl text-text mt-1">
                  Managed Studio Desk
                </div>
                <div className="font-body text-xs text-text-muted mt-1">
                  Handled with assistant support ↗
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-24 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          Studio Values
        </span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-text mt-3 mb-12">
          How We Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v) => (
            <div
              key={v.number}
              className="p-8 rounded-2xl bg-surface border border-border flex flex-col gap-3"
            >
              <span className="font-mono text-xs text-accent-bright font-bold">
                {v.number}
              </span>
              <h3 className="font-display font-bold text-2xl text-text">{v.title}</h3>
              <p className="font-body text-base text-text-secondary leading-relaxed">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team in Nigeria, UK & US */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-24 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          Global Mesh
        </span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-text mt-3 mb-12">
          Nigeria, UK &amp; US
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.team.map((m) => (
            <div
              key={m.id}
              className="p-8 rounded-2xl bg-surface border border-border flex flex-col gap-3"
            >
              <span className="font-mono text-xs text-accent-bright uppercase tracking-wider">
                {m.location}
              </span>
              <h3 className="font-display font-bold text-2xl text-text">{m.name}</h3>
              <p className="font-mono text-xs text-text-muted">{m.role}</p>
              <p className="font-body text-sm text-text-secondary leading-relaxed mt-2">
                {m.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          Tools &amp; Platforms
        </span>
        <div className="flex flex-wrap gap-3 mt-6">
          {[...toolsRow1, ...toolsRow2].map((t) => (
            <span
              key={t}
              className="px-4 py-2 rounded-full bg-surface border border-border font-mono text-xs text-text"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
