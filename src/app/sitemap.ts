import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { profile } from "@/lib/profile";
import { siteUrl, socialCards, type SocialCard } from "@/lib/site-metadata";

export const dynamic = "force-static";

// the content each page renders, so its lastmod moves only when that page changes
const sources: Record<keyof typeof socialCards, string[]> = {
  home: ["src/content/home.mdx", "src/content/intro.mdx", "src/lib/timeline-photos.ts"],
  experience: ["src/content/experience.mdx"],
  keynotes: ["src/content/keynotes.mdx"],
  projects: ["src/content/projects.mdx"],
  uiTheme: ["src/content/ui-theme.mdx"],
  blog: ["src/content/blog.mdx"],
  spacemanSkills: ["src/content/spaceman-skills.mdx"],
  spacemanTheme: ["src/content/spaceman-react-theme-animation.mdx"],
  diagonalPattern: ["src/content/blog/diagonal-background-pattern-with-tailwindcss.mdx"],
  imperativeHandle: ["src/content/blog/clean-react-code-use-imperative-handle.mdx"],
  closures: ["src/content/blog/closures-in-javascript.mdx"],
  story: ["src/content/story.mdx"],
};

// the sitemap renders once at build time, where CI checks out the full history; without git it leaves lastmod out
function lastCommit(paths: string[]): Date | undefined {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], { encoding: "utf8" }).trim();
    return date ? new Date(date) : undefined;
  } catch {
    return undefined;
  }
}

const priority = (card: SocialCard) =>
  card.path === "/" ? 1 : ["/experience", "/projects", "/keynotes", "/blog"].includes(card.path) ? 0.8 : 0.6;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(socialCards) as (keyof typeof socialCards)[]).map((key) => {
    const card = socialCards[key];
    return {
      url: new URL(card.path, siteUrl).href,
      lastModified: lastCommit(sources[key]),
      priority: priority(card),
    };
  });

  return [
    ...pages,
    { url: new URL(profile.resume, siteUrl).href, lastModified: lastCommit([`public${profile.resume}`]), priority: 0.7 },
    { url: new URL("/llms.txt", siteUrl).href, priority: 0.3 },
    { url: new URL("/llms-full.txt", siteUrl).href, priority: 0.3 },
  ];
}
