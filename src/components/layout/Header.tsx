"use client";

import React, { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Calendar, Mail, MessageCircle, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMotion } from "@/components/providers/MotionProvider";

const navItems = [
  { label: "Studio", href: "/" },
  { label: "Selected Work", href: "/work" },
  { label: "Capabilities", href: "/services" },
  { label: "Our Approach", href: "/process" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Start a Project", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { navigateWithWipe } = useMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [talkOpen, setTalkOpen] = useState(false);
  const [africaTime, setAfricaTime] = useState("--:--");
  const [localTime, setLocalTime] = useState("--:--");

  const lastScrollY = useRef(0);
  const talkRef = useRef<HTMLDivElement>(null);

  // Live Africa (WAT) & local clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setAfricaTime(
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
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll compact & hide-on-down / show-on-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      if (y > 140 && y > lastScrollY.current + 6 && !menuOpen && !talkOpen) {
        setIsHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setIsHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, talkOpen]);

  // Close Let's Talk popover on outside click or Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTalkOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (talkRef.current && !talkRef.current.contains(e.target as Node)) {
        setTalkOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setTalkOpen(false);
    navigateWithWipe(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        } ${
          isScrolled
            ? "bg-bg/80 backdrop-blur-xl border-b border-border py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          {/* Brand Wordmark & Official DS Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="flex h-8 w-10 sm:h-9 sm:w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#faf8f5] p-1 ring-1 ring-border transition-all group-hover:ring-accent-bright group-hover:shadow-[0_0_16px_rgba(230,57,70,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.logoUrl}
                alt="Digit Studio official DS logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-mono font-bold text-xs sm:text-sm tracking-[0.22em] text-text uppercase">
              {siteConfig.brand}
            </span>
          </a>

          {/* Desktop Text Nav with Upward Label Swap & Underline Draw */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`group relative overflow-hidden font-mono text-xs uppercase tracking-[0.12em] py-1 ${
                    active ? "text-accent-bright font-semibold" : "text-text-secondary"
                  }`}
                >
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="block absolute left-0 top-full text-text transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                  >
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-accent-bright transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle, Let's Talk Pill, MENU Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="w-10 h-10 rounded-full border border-border bg-surface/80 hover:border-accent-bright text-text flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 transition-transform duration-300 rotate-0" />
              ) : (
                <Moon className="w-4 h-4 transition-transform duration-300 rotate-0" />
              )}
            </button>

            {/* Always-Visible "Let's talk" Pill + Panel */}
            <div ref={talkRef} className="relative">
              <button
                type="button"
                onClick={() => setTalkOpen((v) => !v)}
                aria-expanded={talkOpen}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-[#F5F2ED] border border-accent-bright/40 shadow-[0_0_20px_rgba(230,57,70,0.3)] transition-all font-mono text-xs font-semibold uppercase tracking-wider cursor-pointer min-h-[40px]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>Let&apos;s talk</span>
              </button>

              {talkOpen && (
                <div className="absolute right-0 mt-3 w-72 rounded-2xl bg-surface border border-border p-4 shadow-2xl z-50 flex flex-col gap-2">
                  <div className="flex items-center justify-between pb-2 border-b border-border font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    <span>Direct to Emmanuel</span>
                    <span className="text-accent-bright">{siteConfig.availability.replyTime}</span>
                  </div>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-accent text-[#F5F2ED] hover:bg-accent-hover transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-4 h-4" />
                      <div>
                        <div className="font-body text-sm font-semibold">WhatsApp</div>
                        <div className="font-mono text-[10px] opacity-80">
                          {siteConfig.contact.whatsappDisplay}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-high hover:border-accent-bright border border-border transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-accent-bright" />
                      <div>
                        <div className="font-body text-sm font-semibold text-text">Email</div>
                        <div className="font-mono text-[10px] text-text-muted">
                          {siteConfig.contact.email}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-muted" />
                  </a>
                  <a
                    href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                      "Hi Emmanuel, I'd like to book a 30-minute discovery call."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-high hover:border-accent-bright border border-border transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-accent-bright" />
                      <div>
                        <div className="font-body text-sm font-semibold text-text">Book a call</div>
                        <div className="font-mono text-[10px] text-text-muted">30-minute chat</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-muted" />
                  </a>
                </div>
              )}
            </div>

            {/* MENU Overlay Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full navigation menu"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-border bg-surface/80 hover:border-accent-bright text-text font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer min-h-[40px]"
            >
              <span className="hidden sm:inline">Menu</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Clip-Path Curtain Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[100] bg-bg/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 lg:p-16 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? "opacity-100 pointer-events-auto [clip-path:inset(0_0_0_0)]"
            : "opacity-0 pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bright">
            [ INDEX DIRECTORY ]
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle theme"
              className="p-2.5 rounded-full border border-border text-text hover:border-accent-bright transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border font-mono text-xs uppercase tracking-widest text-text hover:border-accent-bright cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 my-auto py-8">
          <nav className="lg:col-span-7 flex flex-col gap-2 sm:gap-3">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                style={{
                  transitionDelay: menuOpen ? `${idx * 70}ms` : "0ms",
                }}
                className={`font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight flex items-baseline gap-4 transition-all duration-500 hover:text-accent-bright hover:translate-x-3 ${
                  menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <span className="font-mono text-xs sm:text-sm text-text-muted font-normal">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="lg:col-span-5 flex flex-col justify-end gap-6 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-12 font-mono text-xs">
            <div>
              <span className="text-text-muted uppercase tracking-widest">Direct Wire</span>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg text-text font-bold mt-1 hover:text-accent-bright"
              >
                {siteConfig.contact.whatsappDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block text-text-secondary mt-1 hover:text-accent-bright"
              >
                {siteConfig.contact.email}
              </a>
            </div>

            <div>
              <span className="text-text-muted uppercase tracking-widest">Local Clocks</span>
              <div className="mt-1 flex gap-6 text-text">
                <span>AFRICA (WAT): {africaTime}</span>
                <span>YOURS: {localTime}</span>
              </div>
            </div>

            <div>
              <span className="text-text-muted uppercase tracking-widest">Channels</span>
              <div className="flex flex-wrap gap-4 mt-2 text-text">
                <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-bright">
                  WhatsApp ↗
                </a>
                <a href={siteConfig.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-bright">
                  LinkedIn ↗
                </a>
                <a href={siteConfig.contact.upworkUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-bright">
                  Upwork (100% JSS) ↗
                </a>
                <a href={siteConfig.contact.fiverrUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-bright">
                  Fiverr ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl w-full mx-auto flex flex-wrap justify-between items-center gap-4 text-xs font-mono text-text-muted">
          <span>{siteConfig.locationLine}</span>
          <span>FOUNDER-LED BY {siteConfig.founder.toUpperCase()}</span>
        </div>
      </div>
    </>
  );
}
