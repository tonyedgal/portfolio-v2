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
import { JsonLd } from "@/components/JsonLd";
import { profile, allSkills } from "@/lib/profile";
import { siteUrl } from "@/lib/site-metadata";
import { siteGraph } from "@/lib/structured-data";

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
  title: { default: `${profile.name} · ${profile.roles[0]}`, template: `%s · ${profile.name}` },
  description: profile.description,
  applicationName: profile.name,
  keywords: [profile.name, ...profile.alternateNames, ...profile.roles, profile.current.organization, ...allSkills],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  openGraph: { siteName: profile.name, locale: "en_US", type: "profile", firstName: profile.givenName, lastName: profile.familyName },
  twitter: { card: "summary_large_image", creator: profile.social.xHandle, site: profile.social.xHandle },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // set these in the hosting provider once the site is added to Search Console and Bing Webmaster Tools
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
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
        <JsonLd data={siteGraph()} />
        {/* React hoists this into the head; the llms.txt links come from each page's metadata */}
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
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
