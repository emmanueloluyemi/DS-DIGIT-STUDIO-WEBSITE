import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Preloader } from "@/components/ui/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { siteConfig } from "@/data/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://digit-studio-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DIGIT STUDIO — Creative Thinking, Digital Craft & Visual Storytelling",
    template: "%s | DIGIT STUDIO",
  },
  description: siteConfig.positioning,
  openGraph: {
    title: "DIGIT STUDIO — Founder-Led Creative & Digital Studio",
    description: siteConfig.tagline,
    url: siteUrl,
    siteName: "Digit Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DIGIT STUDIO",
    description: siteConfig.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const noFlashThemeScript = `
(function() {
  try {
    var saved = localStorage.getItem('digit-theme');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: siteConfig.brandName,
    url: siteUrl,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    description: siteConfig.positioning,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.whatsappNumber,
    sameAs: [
      siteConfig.contact.linkedinUrl,
      siteConfig.contact.upworkUrl,
      siteConfig.contact.fiverrUrl,
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${bricolage.variable} ${manrope.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-bg text-text antialiased selection:bg-accent selection:text-[#F5F2ED]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-[#F5F2ED] focus:font-mono focus:text-xs"
        >
          Skip to main content
        </a>

        <div className="film-grain" aria-hidden="true" />
        <div className="glow-corner-tr" aria-hidden="true" />
        <div className="glow-corner-bl" aria-hidden="true" />

        <ThemeProvider>
          <MotionProvider>
            <Preloader />
            <Header />
            <main id="main-content" className="relative z-10 flex-1 w-full">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
