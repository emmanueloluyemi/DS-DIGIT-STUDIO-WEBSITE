"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { useMotion } from "@/components/providers/MotionProvider";

gsap.registerPlugin(ScrollTrigger);

/* 1. Masked Text Reveal */
export function MaskedReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) {
      gsap.set(el, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          delay,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [delay, reducedMotion]);

  return (
    <div className="overflow-hidden">
      <div ref={ref} className={className}>
        {children}
      </div>
    </div>
  );
}

/* 2. Word-by-Word Scroll Scrub Reveal */
export function WordScrubReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { reducedMotion } = useMotion();
  const words = text.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;
    const wordEls = container.querySelectorAll(".scrub-word");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            end: "bottom 48%",
            scrub: 1,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span key={idx} className="scrub-word inline-block mr-[0.26em]">
          {word}
        </span>
      ))}
    </p>
  );
}

/* 3. Magnetic Button with Fill Sweep & Sliding Arrow */
interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  target?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  target,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const { reducedMotion, navigateWithWipe } = useMotion();

  useEffect(() => {
    const el = btnRef.current;
    if (!el || reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.22, y: y * 0.22, duration: 0.3, ease: "power2.out" });
      if (fillRef.current) {
        const relX = ((e.clientX - rect.left) / rect.width) * 100;
        const relY = ((e.clientY - rect.top) / rect.height) * 100;
        fillRef.current.style.transformOrigin = `${relX}% ${relY}%`;
      }
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
    };

    el.addEventListener("mousemove", onMove as EventListener);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove as EventListener);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  const baseStyles =
    variant === "primary"
      ? "bg-accent text-[#F5F2ED] border border-accent-bright/40 shadow-[0_0_24px_rgba(230,57,70,0.3)]"
      : "bg-surface-high text-text border border-border";

  const content = (
    <>
      <span
        ref={fillRef}
        aria-hidden="true"
        className={`absolute inset-0 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          variant === "primary" ? "bg-accent-bright" : "bg-accent"
        }`}
      />
      <span
        className={`relative z-10 flex items-center gap-2.5 transition-colors duration-300 ${
          variant === "secondary" ? "group-hover:text-[#F5F2ED]" : ""
        }`}
      >
        <span>{children}</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );

  const classes = `group relative overflow-hidden inline-flex items-center justify-center px-6 py-3.5 rounded-full font-body font-semibold text-sm tracking-wide transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright min-h-[48px] ${baseStyles} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <a
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={isExternal ? target || "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={(e) => {
          if (!isExternal && !href.startsWith("#")) {
            e.preventDefault();
            navigateWithWipe(href);
          }
        }}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      className={classes}
    >
      {content}
    </button>
  );
}

/* 4. Cursor-Reactive Floating Icon / Pill (Exact Section 13.3 Specs) */
export function FloatingIcon({
  children,
  period = 8,
  amplitude = 8,
  className = "",
}: {
  children: React.ReactNode;
  period?: number;
  amplitude?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [haloOpacity, setHaloOpacity] = useState(0);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const idle = gsap.to(el, {
      x: amplitude,
      y: -amplitude * 0.8,
      rotation: 3,
      duration: period / 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    if (!window.matchMedia("(pointer: fine)").matches) {
      return () => {
        idle.kill();
      };
    }

    let isPulled = false;
    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 180) {
        isPulled = true;
        const strength = Math.pow(1 - dist / 180, 2);
        const pullX = (dx / (dist || 1)) * strength * 28;
        const pullY = (dy / (dist || 1)) * strength * 28;
        const rot = (dx / 180) * 6;
        setHaloOpacity(strength * 0.55);
        gsap.to(el, {
          x: pullX,
          y: pullY,
          rotation: rot,
          duration: 0.28,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (isPulled) {
        isPulled = false;
        setHaloOpacity(0);
        gsap.to(el, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.1,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      idle.kill();
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [amplitude, period, reducedMotion]);

  return (
    <div
      ref={ref}
      className={`relative inline-block will-change-transform ${className}`}
      style={{
        boxShadow: haloOpacity > 0 ? `0 0 28px rgba(230, 57, 70, ${haloOpacity})` : undefined,
      }}
    >
      {children}
    </div>
  );
}

/* 5. Count-Up Stat Number (Exact Section 13.8 Specs: 1.6s, power2.out, 80% vh, once) */
export function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) {
      el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
      return;
    }

    const obj = { current: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        current: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${prefix}${obj.current.toFixed(decimals)}${suffix}`;
        },
      });
    });

    return () => ctx.revert();
  }, [decimals, prefix, reducedMotion, suffix, value]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* 6. Glowing Divider Line with Scroll Spark (Signature Moment #8) */
export function ScrollDivider() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const line = lineRef.current;
    const spark = sparkRef.current;
    if (!line || !spark || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spark,
        { left: "0%" },
        {
          left: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: line,
            start: "top 90%",
            end: "bottom 15%",
            scrub: 0.8,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={lineRef} className="relative w-full h-px bg-border overflow-hidden">
      <div
        ref={sparkRef}
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-accent-bright to-transparent shadow-[0_0_12px_#E63946]"
      />
    </div>
  );
}
