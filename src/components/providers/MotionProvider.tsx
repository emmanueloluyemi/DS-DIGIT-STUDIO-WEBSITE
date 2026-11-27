"use client";

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  navigateWithWipe: (href: string) => void;
}

const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
  toggleReducedMotion: () => {},
  navigateWithWipe: () => {},
});

export function useMotion() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [cursorMode, setCursorMode] = useState<"default" | "link" | "media" | "hidden">("default");

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const pathname = usePathname();
  const router = useRouter();

  // Detect reduced motion preference & saved setting
  useEffect(() => {
    const osQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saved = localStorage.getItem("digit-reduce-motion");
    const initial = saved !== null ? saved === "true" : osQuery.matches;
    setReducedMotion(initial);
    document.documentElement.classList.toggle("reduce-motion", initial);

    const onOsChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem("digit-reduce-motion") === null) {
        setReducedMotion(e.matches);
        document.documentElement.classList.toggle("reduce-motion", e.matches);
      }
    };
    osQuery.addEventListener("change", onOsChange);
    return () => osQuery.removeEventListener("change", onOsChange);
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      localStorage.setItem("digit-reduce-motion", String(next));
      document.documentElement.classList.toggle("reduce-motion", next);
      return next;
    });
  }, []);

  // Lenis smooth scroll driven from GSAP ticker
  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Refresh ScrollTrigger & scroll to top on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Crimson page-transition wipe
  const navigateWithWipe = useCallback(
    (href: string) => {
      if (href === pathname) return;
      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }
      if (reducedMotion || !wipeRef.current) {
        router.push(href);
        return;
      }

      const wipe = wipeRef.current;
      gsap.killTweensOf(wipe);
      gsap.set(wipe, { yPercent: 100, display: "block" });
      gsap.to(wipe, {
        yPercent: 0,
        duration: 0.42,
        ease: "power4.inOut",
        onComplete: () => {
          router.push(href);
          gsap.to(wipe, {
            yPercent: -100,
            duration: 0.52,
            delay: 0.08,
            ease: "power4.inOut",
            onComplete: () => {
              gsap.set(wipe, { display: "none" });
            },
          });
        },
      });
    },
    [pathname, reducedMotion, router]
  );

  // Pointer device detection + custom cursor + spotlight
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    setIsPointerDevice(finePointer);
    if (!finePointer || reducedMotion) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let spotX = mouseX;
    let spotY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("input, textarea, select")) {
        setCursorMode("hidden");
        setCursorLabel(null);
        return;
      }

      const mediaEl = target.closest("[data-cursor]") as HTMLElement | null;
      if (mediaEl) {
        setCursorMode("media");
        setCursorLabel(mediaEl.getAttribute("data-cursor") || "Open case");
        return;
      }

      if (target.closest("a, button, [role='button']")) {
        setCursorMode("link");
        setCursorLabel(null);
        return;
      }

      setCursorMode("default");
      setCursorLabel(null);
    };

    const onMouseDown = () => {
      if (ringRef.current) ringRef.current.style.scale = "0.8";
    };
    const onMouseUp = () => {
      if (ringRef.current) ringRef.current.style.scale = "1";
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      spotX += (mouseX - spotX) * 0.08;
      spotY += (mouseY - spotY) * 0.08;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${spotX - 260}px, ${spotY - 260}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [reducedMotion]);

  return (
    <MotionContext.Provider value={{ reducedMotion, toggleReducedMotion, navigateWithWipe }}>
      {/* Crimson cursor spotlight (520px, lerp 0.08) */}
      {isPointerDevice && !reducedMotion && (
        <div
          id="cursor-spotlight"
          ref={spotlightRef}
          aria-hidden="true"
          className="fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none z-[2] opacity-40 dark:opacity-25 blur-[90px]"
          style={{
            background: "radial-gradient(circle, rgba(230, 57, 70, 0.22) 0%, rgba(139, 13, 26, 0.08) 45%, transparent 70%)",
          }}
        />
      )}

      {/* Custom cursor dot & ring */}
      {isPointerDevice && !reducedMotion && cursorMode !== "hidden" && (
        <>
          <div
            ref={dotRef}
            aria-hidden="true"
            className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accent-bright pointer-events-none z-[10000]"
          />
          <div
            ref={ringRef}
            aria-hidden="true"
            className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out ${
              cursorMode === "media"
                ? "w-[84px] h-[84px] bg-accent/85 border border-accent-bright backdrop-blur-sm"
                : cursorMode === "link"
                  ? "w-[56px] h-[56px] border border-accent-bright bg-accent-bright/10"
                  : "w-[36px] h-[36px] border border-accent-bright/50"
            }`}
          >
            {cursorMode === "media" && cursorLabel && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED] font-semibold text-center px-1 leading-tight">
                {cursorLabel}
              </span>
            )}
          </div>
        </>
      )}

      {/* Crimson page-transition wipe */}
      <div
        ref={wipeRef}
        aria-hidden="true"
        className="fixed inset-0 z-[9998] bg-accent hidden pointer-events-none"
      />

      {children}
    </MotionContext.Provider>
  );
}
