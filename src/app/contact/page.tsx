"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { ContactSection } from "@/components/home/ContactSection";

export default function ContactPage() {
  const [times, setTimes] = useState({ wat: "--:--", local: "--:--", ldn: "--:--", nyc: "--:--" });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const fmt = (tz?: string) =>
        new Intl.DateTimeFormat("en-GB", {
          ...(tz ? { timeZone: tz } : {}),
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
      setTimes({
        wat: fmt("Africa/Lagos"),
        local: fmt(),
        ldn: fmt("Europe/London"),
        nyc: fmt("America/New_York"),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full pt-28">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-8">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          06 / Contact
        </span>
        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text mt-4">
          Start a
          <br />
          conversation
        </h1>
        <p className="font-body text-base sm:text-xl text-text-secondary max-w-2xl mt-5">
          {siteConfig.locationLine}
        </p>

        {/* Live Timezones & Platform Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
          <div className="p-4 rounded-2xl bg-surface border border-border font-mono text-xs">
            <span className="text-accent-bright block uppercase">Lagos (WAT)</span>
            <strong className="text-lg text-text mt-1 block">{times.wat}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-border font-mono text-xs">
            <span className="text-text-muted block uppercase">Your Local</span>
            <strong className="text-lg text-text mt-1 block">{times.local}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-border font-mono text-xs">
            <span className="text-text-muted block uppercase">London (UK)</span>
            <strong className="text-lg text-text mt-1 block">{times.ldn}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-border font-mono text-xs">
            <span className="text-text-muted block uppercase">New York (US)</span>
            <strong className="text-lg text-text mt-1 block">{times.nyc}</strong>
          </div>
        </div>
      </section>

      <ContactSection showHeader={false} />
    </div>
  );
}
