"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { faqData, FaqItem } from "@/data/faq";
import { ContactSection } from "@/components/home/ContactSection";

const groups: FaqItem["group"][] = [
  "Working together",
  "Pricing and timelines",
  "Platforms",
  "Process",
  "Support",
];

export default function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(faqData[0].id);

  return (
    <div className="w-full pt-28">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-16 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          05 / FAQ
        </span>
        <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text mt-4">
          Frequently Asked
        </h1>
        <p className="font-body text-base sm:text-xl text-text-secondary max-w-2xl mt-5">
          Clear answers on how we work, pricing, platforms, timelines, and post-launch support.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20 flex flex-col gap-14">
        {groups.map((group) => {
          const items = faqData.filter((f) => f.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="flex flex-col gap-4">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                {group}
              </h2>
              <div className="flex flex-col gap-3">
                {items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-surface border border-border overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-display font-semibold text-lg sm:text-xl text-text">
                          {item.question}
                        </span>
                        <Plus
                          className={`w-5 h-5 text-accent-bright shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-all duration-400 ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-6 pb-6 pt-4 border-t border-border font-body text-sm sm:text-base text-text-secondary leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      <ContactSection />
    </div>
  );
}
