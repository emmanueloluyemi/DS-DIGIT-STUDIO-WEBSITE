import React from "react";
import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { toolsRow1, toolsRow2 } from "@/data/tools";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: "About",
  description:
    "About Digit Studio and founder Emmanuel Oluyemi. Based in Africa, working with clients worldwide.",
};

const values = [
  {
    number: "01",
    title: "Direct access, no gatekeepers",
    body: "You speak directly with Emmanuel — not an account executive or a ticket queue. Fast replies, plain English, and honest advice from day one.",
  },
  {
    number: "02",
    title: "Details that matter",
    body: "The spacing, the speed, the wording, and the small interactions most agencies rush past are the exact details that make a brand feel trustworthy.",
  },
  {
    number: "03",
    title: "Your success comes first",
    body: "When my clients win, I win. Every identity, website, and motion piece is built to earn trust, win clients, and grow your business.",
  },
  {
    number: "04",
    title: "Radical honesty",
    body: "Studio concepts are labelled as concepts. Confidential client work stays under NDA. No inflated numbers or borrowed logos.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full pt-28">
      {/* Founder Editorial Story (No Image) */}
      <section className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-24 border-b border-border overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[-8%] w-[520px] h-[520px] rounded-full blur-[110px] opacity-25 dark:opacity-12"
          style={{
            background:
              "radial-gradient(circle, rgba(230, 57, 70, 0.35) 0%, rgba(139, 13, 26, 0.16) 50%, transparent 72%)",
          }}
        />

        <span className="relative z-10 font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          04 / About Digit Studio
        </span>
        <h1 className="relative z-10 font-display font-extrabold uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl text-text mt-4 max-w-5xl">
          When my clients win,
          <br />
          I win.
        </h1>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 mt-14 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
              FOUNDER &amp; CREATIVE TECHNOLOGIST
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-text">
              {siteConfig.founder}
            </h2>
            <p className="font-mono text-xs text-accent-bright uppercase tracking-wider">
              Based in Africa, working with clients worldwide.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent hover:bg-accent-hover text-[#F5F2ED] font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {siteConfig.contact.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface border border-border hover:border-accent-bright text-text font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-bright" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6 font-body text-base sm:text-xl text-text-secondary leading-relaxed">
            <p className="font-display text-2xl sm:text-3xl font-bold text-text leading-snug">
              I build brands and websites for one reason: I want to see your business succeed. Not just look good, but win clients, build trust and grow.
            </p>
            <p>
              Every project starts with a real conversation, usually on WhatsApp, where I learn your business, your customers and what success looks like for you. Then I take care of the details most people skip: the spacing, the speed, the wording and the small touches that make a brand feel trustworthy.
            </p>
            <p>
              With over 3 years of hands-on craft across branding, web development, AI video, and digital campaigns, I lead every engagement personally. You talk directly to the person designing your system, refining your message, and shipping your code.
            </p>
            <p>
              I stay close from the first idea to launch day and after it. You always know where your project stands, you can reach me directly, and I don&apos;t stop until you are genuinely happy with the result. Based in Africa, working with clients worldwide.
            </p>

            {/* Proof Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <a
                href={siteConfig.contact.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                  Upwork Verified
                </div>
                <div className="font-display font-bold text-2xl text-text mt-1">
                  100% Job Success • 5★
                </div>
                <div className="font-body text-xs text-text-muted mt-1">
                  View Upwork profile ↗
                </div>
              </a>
              <a
                href={siteConfig.contact.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-surface border border-border hover:border-accent-bright transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                  Fiverr Channel
                </div>
                <div className="font-display font-bold text-2xl text-text mt-1">
                  Managed Studio Desk
                </div>
                <div className="font-body text-xs text-text-muted mt-1">
                  Handled with assistant support ↗
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-24 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          Studio Values
        </span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-text mt-3 mb-12">
          How We Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v) => (
            <div
              key={v.number}
              className="p-8 rounded-2xl bg-surface border border-border flex flex-col gap-3"
            >
              <span className="font-mono text-xs text-accent-bright font-bold">
                {v.number}
              </span>
              <h3 className="font-display font-bold text-2xl text-text">{v.title}</h3>
              <p className="font-body text-base text-text-secondary leading-relaxed">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 border-b border-border">
        <span className="font-mono text-xs text-accent-bright uppercase tracking-[0.14em]">
          Tools &amp; Platforms
        </span>
        <div className="flex flex-wrap gap-3 mt-6">
          {[...toolsRow1, ...toolsRow2].map((t) => (
            <span
              key={t}
              className="px-4 py-2 rounded-full bg-surface border border-border font-mono text-xs text-text"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
