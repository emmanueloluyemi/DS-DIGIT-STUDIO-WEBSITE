import React from "react";
import { processData } from "@/data/process";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: "Process",
  description:
    "How projects move at Digit Studio: Discovery, Strategy & Direction, Design & Development, Review & Refinement, and Delivery.",
};

export default function ProcessPage() {
  return (
    <div className="w-full pt-28">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-16 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          03 / How Projects Move
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
          <h1 className="lg:col-span-8 font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text">
            A clear process. Thoughtful execution.
          </h1>
          <p className="lg:col-span-4 font-body text-base sm:text-lg text-text-secondary">
            Every project follows a milestone-gated rhythm with live staging links and direct access to Emmanuel.
          </p>
        </div>
      </section>

      {processData.map((step, idx) => (
        <section
          key={step.number}
          className={`min-h-[85svh] w-full flex items-center py-20 px-5 sm:px-8 lg:px-14 border-b border-border ${
            idx % 2 === 1 ? "bg-surface" : "bg-bg"
          }`}
        >
          <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                {step.phase} • {step.duration}
              </span>
              <div className="font-display font-extrabold text-[22vw] sm:text-[14vw] lg:text-[11vw] leading-[0.85] text-text/15 select-none">
                {step.number}
              </div>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-text -mt-6">
                {step.title}
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="font-body text-lg sm:text-2xl text-text-secondary leading-relaxed">
                {step.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-6 rounded-2xl bg-bg/60 border border-border">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-accent-bright">
                    What Emmanuel needs from you
                  </span>
                  <p className="font-body text-sm sm:text-base text-text mt-3 leading-relaxed">
                    {step.whatWeNeed}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-bg/60 border border-border">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-accent-bright">
                    What you receive
                  </span>
                  <p className="font-body text-sm sm:text-base text-text mt-3 leading-relaxed">
                    {step.whatYouReceive}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <ContactSection />
    </div>
  );
}
