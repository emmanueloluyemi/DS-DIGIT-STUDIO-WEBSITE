"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { toolsRow1, toolsRow2 } from "@/data/tools";
import { useMotion } from "@/components/providers/MotionProvider";
import { FloatingIcon } from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export function ToolsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const hoverFactor = useRef(1);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const t1 = track1Ref.current;
    const t2 = track2Ref.current;
    if (!section || !t1 || !t2 || reducedMotion) return;

    let pos1 = 0;
    let pos2 = -50;
    let scrollVel = 0;

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        scrollVel = self.getVelocity();
      },
    });

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 1000, 0.05);
      const absVel = Math.abs(scrollVel);
      const speedMult = Math.min(4, 1 + absVel / 800);
      const skew = Math.max(-8, Math.min(8, scrollVel / 200));

      // Base speed ~60px/s mapped cleanly to percentage of track width
      const step = (dt * 60 * speedMult * hoverFactor.current) / 18;
      pos1 -= step;
      pos2 += step;

      if (pos1 <= -50) pos1 += 50;
      if (pos2 >= 0) pos2 -= 50;

      t1.style.transform = `translate3d(${pos1}%, 0, 0) skewX(${skew}deg)`;
      t2.style.transform = `translate3d(${pos2}%, 0, 0) skewX(${-skew}deg)`;

      scrollVel *= 0.92;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => {
        hoverFactor.current = 0.2;
      }}
      onMouseLeave={() => {
        hoverFactor.current = 1;
      }}
      className="relative w-full py-20 overflow-hidden select-none border-y border-border bg-[#F5F2ED] text-[#0B0B0B] dark:bg-[#F5F2ED] dark:text-[#0B0B0B] [html:not(.dark)_&]:bg-[#0B0B0B] [html:not(.dark)_&]:text-[#F5F2ED]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 mb-8 flex items-center justify-between font-mono text-xs uppercase tracking-widest opacity-70">
        <span>Tools &amp; Platforms</span>
        <span>Editable Stack</span>
      </div>

      <div className="flex flex-col gap-5">
        <div ref={track1Ref} className="flex w-max gap-4 will-change-transform">
          {[...toolsRow1, ...toolsRow1].map((tool, i) => (
            <FloatingIcon key={`r1-${i}`} period={7 + (i % 4)} amplitude={5}>
              <span className="inline-flex items-center px-6 py-3 rounded-full border border-current/20 bg-current/5 font-mono text-xs sm:text-sm uppercase tracking-wider font-medium">
                {tool}
              </span>
            </FloatingIcon>
          ))}
        </div>

        <div ref={track2Ref} className="flex w-max gap-4 will-change-transform">
          {[...toolsRow2, ...toolsRow2].map((tool, i) => (
            <FloatingIcon key={`r2-${i}`} period={8 + (i % 5)} amplitude={5}>
              <span className="inline-flex items-center px-6 py-3 rounded-full border border-[#8B0D1A]/40 text-[#8B0D1A] dark:text-[#8B0D1A] [html:not(.dark)_&]:text-[#E63946] bg-[#8B0D1A]/10 font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold">
                {tool}
              </span>
            </FloatingIcon>
          ))}
        </div>
      </div>
    </section>
  );
}
