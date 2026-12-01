import "./globals.css";
import type { Metadata, Viewport } from "next";
import {
  Albert_Sans,
  DM_Sans,
  Geist_Mono,
  Manrope,
  Merriweather,
  Noto_Sans,
  Outfit,
  Oxanium,
  Source_Serif_4,
} from "next/font/google";
import { AnalyticsProvider } from "@/components/posthog-provider";
import { SoundPrompt } from "@/components/SoundPrompt";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { MotionPreference } from "@/components/MotionPreference";
import { PortfolioLayout } from "@/components/PortfolioLayout";
import { preferencesScript } from "@/lib/preferences-script";
import { cn } from "@/lib/utils";
import { siteUrl } from "@/lib/site-metadata";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--type-geist-mono",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--type-manrope",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--type-noto-sans",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--type-dm-sans",
  display: "swap",
  preload: false,
});

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--type-oxanium",
  display: "swap",
  preload: false,
});

const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--type-merriweather",
  display: "swap",
  preload: false,
});

const albertSans = Albert_Sans({
  subsets: ["latin"],
  variable: "--type-albert-sans",
  display: "swap",
  preload: false,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--type-outfit",
  display: "swap",
  preload: false,
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--type-source-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Tony Edgal · Frontend Engineer", template: "%s · Tony Edgal" },
  authors: [{ name: "Tony Edgal", url: siteUrl }],
  creator: "Tony Edgal",
  description:
    "Tony Edgal is a Frontend, Design, and Fullstack Engineer building web and desktop applications with TypeScript, React, and Next.js.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full max-lg:motion-safe:scroll-smooth motion-reduce:scroll-auto",
        geistMono.variable,
        manrope.variable,
        notoSans.variable,
        dmSans.variable,
        oxanium.variable,
        merriweather.variable,
        albertSans.variable,
        outfit.variable,
        sourceSerif.variable,
      )}
      suppressHydrationWarning
    >
      <body
        className={cn(
          "flex min-h-full flex-col bg-background antialiased text-foreground",
          "pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]",
          "font-sans",
          "selection:bg-accent selection:text-accent-foreground",
        )}
      >
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: "Tony Edgal",
                  url: siteUrl,
                  sameAs: [
                    "https://github.com/tonyedgal",
                    "https://www.linkedin.com/in/anthony-edgal-8ba13715b/",
                    "https://x.com/TonyEdgal",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  name: "Tony Edgal",
                  url: siteUrl,
                  author: { "@id": `${siteUrl}/#person` },
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <AnalyticsProvider>
          <ThemeProvider>
            <a
              className="fixed top-4 left-4 z-100 -translate-y-[200%] bg-background px-4 py-3 text-foreground focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              href="#content"
            >
              Skip to content
            </a>
            <MotionPreference>
              <PortfolioLayout>{children}</PortfolioLayout>
            </MotionPreference>
            <SoundPrompt />
          </ThemeProvider>
        </AnalyticsProvider>
      </body>
    </html>
  );
}
