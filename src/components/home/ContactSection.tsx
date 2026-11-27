"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

const budgetOptions = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000+",
  "Not sure yet",
];

export function ContactSection({ showHeader = true }: { showHeader?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(servicesData[1].title);
  const [budget, setBudget] = useState("$1,000–$3,000");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setStatus("error");
      setErrorMsg("Please add your name, valid email, and a short note (10+ characters).");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          service,
          budget,
          link,
          message,
          company_website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not send enquiry.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please message Emmanuel directly on WhatsApp."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-28 lg:py-36 px-5 sm:px-8 lg:px-14 bg-bg"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">
        {showHeader && (
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
              09 / LET&apos;S BUILD SOMETHING
            </span>
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl tracking-tight text-text leading-[0.95]">
              Let&apos;s turn your next idea into something meaningful.
            </h2>
            <p className="font-body text-base sm:text-xl text-text-secondary">
              Have a project in mind? Tell us what you are building, what you need and where you want to go. Let&apos;s explore how we can make it happen.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Human Contact First */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-accent hover:bg-accent-hover text-[#F5F2ED] transition-all flex items-center justify-between shadow-xl group"
            >
              <div className="flex items-center gap-4">
                <MessageCircle className="w-7 h-7 shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest opacity-80">
                    Fastest • Primary
                  </div>
                  <div className="font-display text-xl font-extrabold">
                    WhatsApp {siteConfig.contact.whatsappDisplay}
                  </div>
                </div>
              </div>
              <span className="font-mono text-sm group-hover:translate-x-1 transition-transform">
                ↗
              </span>
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="p-6 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-accent-bright shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Direct Email
                  </div>
                  <div className="font-body text-base font-semibold text-text">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </div>
              <span className="font-mono text-sm text-text-muted group-hover:translate-x-1 transition-transform">
                ↗
              </span>
            </a>

            <a
              href={`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
                "Hi Emmanuel, I'd like to book a 30-minute call."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <Calendar className="w-6 h-6 text-accent-bright shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Live Chat
                  </div>
                  <div className="font-body text-base font-semibold text-text">
                    Book a 30-minute call
                  </div>
                </div>
              </div>
              <span className="font-mono text-sm text-text-muted group-hover:translate-x-1 transition-transform">
                ↗
              </span>
            </a>

            <p className="font-mono text-xs text-text-muted pt-2">
              Reply promise: under 2 hours during WAT business hours, within 24 hours worldwide. NDA available on request.
            </p>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl bg-surface border border-border">
            {status === "success" ? (
              <div className="py-12 flex flex-col items-center text-center gap-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-500" />
                <h3 className="font-display font-bold text-3xl text-text">
                  Enquiry received
                </h3>
                <p className="font-body text-base text-text-secondary max-w-md">
                  Thanks {name} — Emmanuel has your brief and will reply within 2 hours. Need to add anything fast? Ping{" "}
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-bright underline"
                  >
                    WhatsApp
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setMessage("");
                    setLink("");
                  }}
                  className="mt-2 px-5 py-2.5 rounded-full border border-border font-mono text-xs uppercase tracking-wider hover:border-accent-bright cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company_website">Leave blank</label>
                  <input
                    id="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Vance"
                      className="w-full px-4 py-3.5 rounded-xl bg-bg border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-bright focus:ring-2 focus:ring-accent-bright/20 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-bg border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-bright focus:ring-2 focus:ring-accent-bright/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-service" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                      Service
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-bg border border-border text-text focus:outline-none focus:border-accent-bright transition-all"
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-link" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                      Optional Link (brief, Figma, site)
                    </label>
                    <input
                      id="contact-link"
                      type="url"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-3.5 rounded-xl bg-bg border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-bright transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    Budget
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {budgetOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBudget(opt)}
                        className={`py-2.5 px-3 rounded-xl font-mono text-xs border transition-all cursor-pointer ${budget === opt
                            ? "bg-accent text-[#F5F2ED] border-accent-bright font-semibold"
                            : "bg-bg border-border text-text-secondary hover:border-accent-bright/50"
                          }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    Tell me about what you want to build *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Goals, timeline, and anything you'd like me to know..."
                    className="w-full px-4 py-3.5 rounded-xl bg-bg border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent-bright focus:ring-2 focus:ring-accent-bright/20 transition-all resize-y"
                  />
                </div>

                {status === "error" && (
                  <p role="alert" className="font-mono text-xs text-accent-bright">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-4 px-6 rounded-full bg-accent hover:bg-accent-hover disabled:opacity-60 text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2.5 transition-all cursor-pointer min-h-[52px]"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Send enquiry to Emmanuel"}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
