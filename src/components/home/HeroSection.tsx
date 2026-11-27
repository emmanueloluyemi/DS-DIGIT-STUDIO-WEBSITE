"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/data/site";
import { useMotion } from "@/components/providers/MotionProvider";
import { Hero3DScene } from "@/components/hero/Hero3DScene";
import { MagneticButton } from "@/components/motion/MotionPrimitives";
import { ProceduralArt } from "@/components/ui/ProceduralArt";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotion();

  const [lagosTime, setLagosTime] = useState("--:--");
  const [localTime, setLocalTime] = useState("--:--");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setLagosTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now)
      );
      setLocalTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now)
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const headlineWrap = headlineWrapRef.current;
    if (!section || !headlineWrap || reducedMotion) return;

    const lines = headlineWrap.querySelectorAll<HTMLElement>(".hero-line-inner");

    const ctx = gsap.context(() => {
      // Exact Section 13.2 entrance: y 110%, rotate 6deg, duration 1.0s, stagger 0.12s, ease power4.out
      gsap.fromTo(
        lines,
        { yPercent: 110, rotate: 6 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.0,
          stagger: 0.12,
          ease: "power4.out",
          delay: 0.15,
        }
      );

      // Scroll-driven compression: scale 1 -> 0.94, opacity 1 -> 0.2, y 0 -> -8vh
      gsap.to(headlineWrap, {
        scale: 0.94,
        opacity: 0.2,
        y: "-8vh",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, section);

    // Cursor horizontal shift up to 12px scaled by line position
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: MouseEvent) => {
      if (!fine) return;
      const norm = (e.clientX / window.innerWidth) * 2 - 1;
      lines.forEach((line, i) => {
        const factor = (i - 1.5) * 0.65;
        gsap.to(line, {
          x: norm * 12 * factor,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    };
    const onLeave = () => {
      lines.forEach((line) => {
        gsap.to(line, {
          x: 0,
          duration: 0.9,
          ease: "elastic.out(1, 0.5)",
          overwrite: "auto",
        });
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] flex flex-col justify-between pt-24 pb-10 px-5 sm:px-8 lg:px-14 overflow-hidden border-b border-border"
    >
      {/* 3D Procedural Emblem (or optional hero video) */}
      {siteConfig.hero.heroVideoUrl ? (
        <video
          src={siteConfig.hero.heroVideoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        />
      ) : (
        <Hero3DScene />
      )}

      {/* Top Dispatch & Dual Live Clocks */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] sm:text-xs text-text-secondary">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-accent-bright" />
          <span className="uppercase tracking-[0.16em] text-text font-semibold">
            [ 01 / DIGIT STUDIO ]
          </span>
          <span className="hidden sm:inline px-2.5 py-0.5 rounded-full bg-surface border border-border text-text-muted">
            LAGOS • UK • US
          </span>
        </div>

        <div className="flex items-center gap-5">
          <span>
            <span className="text-accent-bright font-semibold">LAGOS (WAT):</span>{" "}
            <strong className="text-text">{lagosTime}</strong>
          </span>
          <span>
            <span className="text-text-muted">YOUR TIME:</span>{" "}
            <strong className="text-text">{localTime}</strong>
          </span>
        </div>
      </div>

      {/* Four Giant Stacked Headline Lines */}
      <div ref={headlineWrapRef} className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-8 pointer-events-none">
        <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[13vw] sm:text-[10.5vw] lg:text-[9.5vw] select-none">
          <span className="block overflow-hidden">
            <span className="hero-line-inner block text-text">
              {siteConfig.hero.lines[0]}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className="hero-line-inner block text-transparent"
              style={{ WebkitTextStroke: "1.5px var(--text)" }}
            >
              {siteConfig.hero.lines[1]}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner block text-accent-bright drop-shadow-[0_0_40px_rgba(230,57,70,0.4)]">
              {siteConfig.hero.lines[2]}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner block text-text">
              {siteConfig.hero.lines[3]}
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom Console: Founder Welcome + Positioning + CTAs + Scroll Cue */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-6 flex items-start sm:items-center gap-4">
          <div
            data-cursor="Say hi"
            className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border border-border shrink-0 shadow-lg"
          >
            <ProceduralArt
              variant="portrait"
              imageUrl={siteConfig.hero.founderMediaUrl}
              title={siteConfig.founder}
            />
          </div>
          <div className="flex flex-col gap-2">
            {siteConfig.availability.open && (
              <div className="inline-flex items-center gap-2.5 w-fit px-3 py-1 rounded-full bg-surface/90 border border-border backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-text">
                  {siteConfig.availability.label}
                </span>
                <span className="font-mono text-[10px] text-text-muted">
                  • {siteConfig.availability.replyTime}
                </span>
              </div>
            )}
            <p className="font-display text-lg sm:text-xl font-bold text-text leading-snug">
              “{siteConfig.hero.welcomeLine}”
            </p>
            <p className="font-body text-sm text-text-secondary max-w-md leading-relaxed">
              {siteConfig.positioning}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-wrap items-center justify-start lg:justify-end gap-4">
          <MagneticButton href="/contact" variant="primary">
            Start your project
          </MagneticButton>
          <MagneticButton
            href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
              "Hi Emmanuel, I'd like to book a 30-minute call."
            )}`}
            variant="secondary"
          >
            Book a 30-minute call
          </MagneticButton>

          {/* Animated Scroll Line Cue */}
          <div className="hidden xl:flex flex-col items-center gap-2 ml-4 text-text-muted">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] [writing-mode:vertical-rl]">
              SCROLL
            </span>
            <div className="w-px h-10 bg-border relative overflow-hidden">
              <div className="w-full h-1/2 bg-accent-bright animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
