"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { ContactSection } from "@/components/home/ContactSection";

export default function ContactPage() {
  const [times, setTimes] = useState({ wat: "--:--", local: "--:--" });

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

        {/* Live Timezones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-xl gap-4 mt-10">
          <div className="p-4 rounded-2xl bg-surface border border-border font-mono text-xs">
            <span className="text-accent-bright block uppercase">Africa (WAT)</span>
            <strong className="text-lg text-text mt-1 block">{times.wat}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-border font-mono text-xs">
            <span className="text-text-muted block uppercase">Your Local</span>
            <strong className="text-lg text-text mt-1 block">{times.local}</strong>
          </div>
        </div>
      </section>

      <ContactSection showHeader={false} />
    </div>
  );
}
