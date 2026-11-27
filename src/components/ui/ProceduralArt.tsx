"use client";

import React from "react";

type Tone = "crimson" | "offwhite" | "black" | "deep-crimson" | "warm-grey" | "obsidian";

interface ProceduralArtProps {
  tone?: Tone;
  title?: string;
  subtitle?: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  className?: string;
  variant?: "case" | "portrait";
}

const tonePalettes: Record<Tone, { bg: string; a: string; b: string; stroke: string; text: string }> = {
  crimson: {
    bg: "linear-gradient(135deg, #2A050A 0%, #8B0D1A 55%, #160407 100%)",
    a: "#E63946",
    b: "#8B0D1A",
    stroke: "rgba(245, 242, 237, 0.25)",
    text: "#F5F2ED",
  },
  "deep-crimson": {
    bg: "linear-gradient(140deg, #120406 0%, #5B0812 50%, #0B0B0B 100%)",
    a: "#C4162A",
    b: "#5B0812",
    stroke: "rgba(245, 242, 237, 0.22)",
    text: "#F5F2ED",
  },
  offwhite: {
    bg: "linear-gradient(135deg, #F5F2ED 0%, #E2DCD2 60%, #D4CCC0 100%)",
    a: "#8B0D1A",
    b: "#C4162A",
    stroke: "rgba(11, 11, 11, 0.18)",
    text: "#0B0B0B",
  },
  black: {
    bg: "linear-gradient(135deg, #0B0B0B 0%, #1C1717 55%, #0B0B0B 100%)",
    a: "#E63946",
    b: "#3D0A10",
    stroke: "rgba(245, 242, 237, 0.16)",
    text: "#F5F2ED",
  },
  obsidian: {
    bg: "linear-gradient(135deg, #0B0B0B 0%, #1C1717 55%, #0B0B0B 100%)",
    a: "#E63946",
    b: "#3D0A10",
    stroke: "rgba(245, 242, 237, 0.16)",
    text: "#F5F2ED",
  },
  "warm-grey": {
    bg: "linear-gradient(135deg, #262220 0%, #3A342F 55%, #1A1715 100%)",
    a: "#E63946",
    b: "#8B0D1A",
    stroke: "rgba(245, 242, 237, 0.22)",
    text: "#F5F2ED",
  },
};

export function ProceduralArt({
  tone = "crimson",
  title,
  subtitle,
  imageUrl,
  videoUrl,
  className = "",
  variant = "case",
}: ProceduralArtProps) {
  const palette = tonePalettes[tone] || tonePalettes.crimson;

  if (videoUrl) {
    return (
      <video
        src={videoUrl}
        autoPlay
        loop
        muted
        playsInline
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={title || "Digit Studio visual"}
        loading="lazy"
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (variant === "portrait") {
    return (
      <div
        className={`relative w-full h-full overflow-hidden flex items-end justify-center ${className}`}
        style={{ background: "linear-gradient(160deg, #181313 0%, #0B0B0B 65%, #3B060D 100%)" }}
      >
        <div
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-55"
          style={{ background: "radial-gradient(circle, #E63946 0%, transparent 70%)" }}
        />
        <svg
          viewBox="0 0 400 480"
          className="w-full h-full relative z-10"
          aria-label="Stylised silhouette placeholder for Emmanuel Oluyemi portrait"
        >
          <defs>
            <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E63946" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F5F2ED" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="160" r="68" fill="#141212" stroke="url(#rimGrad)" strokeWidth="2.5" />
          <path
            d="M72 480 C72 340, 125 270, 200 270 C275 270, 328 340, 328 480 Z"
            fill="#141212"
            stroke="url(#rimGrad)"
            strokeWidth="2.5"
          />
          <circle cx="200" cy="160" r="115" fill="none" stroke="rgba(245,242,237,0.08)" strokeDasharray="4 6" />
        </svg>
        <div className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded bg-black/60 backdrop-blur-sm border border-white/10 font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/80">
          Portrait Placeholder • Replace in src/data/site.ts
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
      style={{ background: palette.bg }}
    >
      {/* Layered soft glowing forms */}
      <div
        className="absolute -top-16 -right-16 w-72 h-72 rounded-full blur-3xl opacity-60"
        style={{ background: `radial-gradient(circle, ${palette.a} 0%, transparent 70%)` }}
      />
      <div
        className="absolute -bottom-20 -left-12 w-80 h-80 rounded-full blur-3xl opacity-45"
        style={{ background: `radial-gradient(circle, ${palette.b} 0%, transparent 70%)` }}
      />

      {/* Abstract geometric SVG sculpture */}
      <svg
        viewBox="0 0 600 400"
        className="w-full h-full relative z-10 opacity-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${tone}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.a} stopOpacity="0.8" />
            <stop offset="100%" stopColor={palette.b} stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="200" r="120" fill="none" stroke={palette.stroke} strokeWidth="1.2" />
        <circle cx="300" cy="200" r="82" fill={`url(#grad-${tone})`} opacity="0.55" />
        <path
          d="M170 290 C220 110, 380 110, 430 290"
          fill="none"
          stroke={palette.a}
          strokeWidth="2.5"
          opacity="0.85"
        />
        <rect
          x="230"
          y="130"
          width="140"
          height="140"
          rx="28"
          transform="rotate(14 300 200)"
          fill="none"
          stroke={palette.stroke}
          strokeWidth="1.5"
        />
        <circle cx="375" cy="145" r="10" fill={palette.a} />
      </svg>

      {(title || subtitle) && (
        <div
          className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-4 font-mono text-[11px] uppercase tracking-wider"
          style={{ color: palette.text }}
        >
          <span className="opacity-85 truncate">{title}</span>
          {subtitle && <span className="opacity-60 shrink-0">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}
