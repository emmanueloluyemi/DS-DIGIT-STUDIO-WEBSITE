"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHidden(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Emmanuel on WhatsApp"
      className={`md:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-accent text-[#F5F2ED] border border-accent-bright/50 shadow-[0_8px_30px_rgba(230,57,70,0.45)] font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
        hidden ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
    >
      <MessageCircle className="w-4 h-4" />
      <span>WhatsApp</span>
    </a>
  );
}
