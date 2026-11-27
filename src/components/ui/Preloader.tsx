"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { useMotion } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/data/site";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const shown = sessionStorage.getItem("digit-preloader-shown");
    if (shown || reducedMotion) {
      return;
    }
    setVisible(true);
    sessionStorage.setItem("digit-preloader-shown", "1");

    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(".preloader-panel-top", {
          yPercent: -100,
          duration: 0.65,
          ease: "power4.inOut",
        });
        gsap.to(".preloader-panel-bottom", {
          yPercent: 100,
          duration: 0.65,
          ease: "power4.inOut",
          onComplete: () => setVisible(false),
        });
      },
    });

    tl.fromTo(
      ".preloader-wordmark",
      { opacity: 0, filter: "blur(12px)", scale: 0.96 },
      { opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.55, ease: "power3.out" }
    )
      .to(
        obj,
        {
          val: 100,
          duration: 0.95,
          ease: "power2.inOut",
          onUpdate: () => setCount(Math.round(obj.val)),
        },
        "-=0.2"
      )
      .to(".preloader-center", { opacity: 0, duration: 0.2, ease: "power2.in" });

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] pointer-events-auto flex flex-col"
      role="status"
      aria-label="Loading Digit Studio"
    >
      <div className="preloader-panel-top flex-1 bg-bg border-b border-border" />
      <div className="preloader-panel-bottom flex-1 bg-bg" />

      <div className="preloader-center fixed inset-0 flex flex-col items-center justify-center gap-6 px-6 pointer-events-none">
        <div className="preloader-wordmark flex items-center gap-4">
          <span className="flex h-11 w-14 sm:h-12 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#faf8f5] p-1.5 ring-1 ring-border shadow-[0_0_24px_rgba(230,57,70,0.45)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.logoUrl}
              alt="Digit Studio DS logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-text uppercase">
            DIGIT STUDIO
          </span>
        </div>
        <div className="w-56 h-[2px] bg-border overflow-hidden rounded-full">
          <div
            className="h-full bg-accent-bright transition-all duration-75"
            style={{ width: `${count}%` }}
          />
        </div>
        <div className="flex items-center gap-6 font-mono text-xs text-text-muted">
          <span>{String(count).padStart(2, "0")} / 100</span>
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="pointer-events-auto underline hover:text-text transition-colors"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
