"use client";

import React from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useMotion } from "@/components/providers/MotionProvider";
import { ProceduralArt } from "@/components/ui/ProceduralArt";

export function FounderSection() {
  const { navigateWithWipe } = useMotion();

  return (
    <section className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 bg-bg border-b border-border">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-16">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
            04 / Founder &amp; Humans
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* HUMANS-style Portrait: starts dimmed, goes full colour + soft tilt on hover */}
          <div className="lg:col-span-5 relative group">
            <div
              data-cursor="Say hi"
              className="w-full aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-surface shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-1 group-hover:scale-[1.015]"
            >
              <div className="w-full h-full opacity-80 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700">
                <ProceduralArt
                  variant="portrait"
                  imageUrl={siteConfig.hero.founderMediaUrl}
                  title={siteConfig.founder}
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-xs text-text-muted">
              <span>LAGOS, NIGERIA (WAT)</span>
              <span>DIRECT ACCESS • NO GATEKEEPERS</span>
            </div>
          </div>

          {/* Bio & Team in UK & US */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
              {siteConfig.role}
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-text">
              {siteConfig.founder}
            </h2>
            <p className="font-display text-xl sm:text-2xl font-semibold text-text leading-snug">
              “Clients don&apos;t hire agencies for layers of account executives. They hire for taste, velocity, and someone who picks up when it matters.”
            </p>
            <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
              I lead every project personally at Digit Studio—from the first WhatsApp voice note to the final production push. {siteConfig.locationLine}
            </p>

            {/* Direct Contact Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-accent hover:bg-accent-hover text-[#F5F2ED] font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-surface border border-border hover:border-accent-bright text-text font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-bright" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>

            {/* UK & US Team Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-border">
              {siteConfig.team.slice(1).map((member) => (
                <div
                  key={member.id}
                  className="p-5 rounded-2xl bg-surface border border-border flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    <span>{member.location}</span>
                    <span className="text-accent-bright">Partner Slot</span>
                  </div>
                  <div className="font-display font-bold text-lg text-text">{member.name}</div>
                  <div className="font-mono text-xs text-accent-bright">{member.role}</div>
                  <p className="font-body text-xs text-text-secondary leading-relaxed">
                    {member.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
