import { readFileSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/lib/profile";
import { siteUrl, socialCards } from "@/lib/site-metadata";

const link = (path: string) => new URL(path, siteUrl).href;

const articles = [
  { card: socialCards.diagonalPattern, file: "diagonal-background-pattern-with-tailwindcss.mdx" },
  { card: socialCards.imperativeHandle, file: "clean-react-code-use-imperative-handle.mdx" },
  { card: socialCards.closures, file: "closures-in-javascript.mdx" },
];

// the profile in plain Markdown, for AI assistants and answer engines that read llms.txt
export function llmsSummary() {
  return [
    `# ${profile.name}`,
    "",
    `> ${profile.description}`,
    "",
    profile.summary.join("\n\n"),
    "",
    "## Contact",
    "",
    `- Website: ${siteUrl}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.social.github}`,
    `- LinkedIn: ${profile.social.linkedin}`,
    `- X: ${profile.social.x}`,
    `- Résumé (PDF): ${link(profile.resume)}`,
    "",
    "## Current role",
    "",
    `${profile.current.title} at ${profile.current.organization}, ${profile.current.location}, since May 2022.`,
    "",
    "## Pages",
    "",
    ...Object.values(socialCards).map((card) => `- [${card.path === "/" ? "Home" : card.title}](${link(card.path)}): ${card.description}`),
    "",
    "## Full profile",
    "",
    `- [Complete text](${link("/llms-full.txt")}): experience, skills, education, talks, projects, and every article in one file.`,
    "",
  ].join("\n");
}

// MDX to plain Markdown: imports, exports and components go, except inside code fences, and images keep their alt text
function mdxToMarkdown(source: string) {
  return source
    .split(/(^```[\s\S]*?^```)/m)
    .map((part, index) =>
      index % 2
        ? part
        : part
            .replace(/^(import|export) .*$/gm, "")
            .replace(/<Image\b[^>]*?alt="([^"]*)"[^>]*\/>/g, "[Image: $1]")
            .replace(/<\/?[A-Z][^>]*>/g, ""),
    )
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function llmsFull() {
  const experience = profile.experience.flatMap((role) => [
    `### ${role.title}, ${role.organization}`,
    "",
    `${role.location} · ${role.dates}`,
    "",
    ...role.products.map((product) => `- ${product}`),
    "",
  ]);

  const skills = Object.entries(profile.skills).map(([group, items]) => `- **${group}:** ${items.join(", ")}`);

  const talks = profile.talks.flatMap((talk) => [
    `### ${talk.title}`,
    "",
    [
      `${talk.kind} at ${talk.event}`,
      "venue" in talk ? talk.venue : undefined,
      new Date(`${talk.date}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" }),
    ]
      .filter(Boolean)
      .join(" · "),
    "",
    talk.description,
    "",
    `${link("/keynotes")}#${talk.id}`,
    "",
  ]);

  const projects = profile.projects.flatMap((item) => [
    `### ${item.name}`,
    "",
    item.description,
    "",
    `- Page: ${link(socialCards[item.key].path)}`,
    `- Website: ${item.website}`,
    `- Source: ${item.repository}`,
    "",
  ]);

  const writing = articles.flatMap(({ card, file }) => [
    `## Article: ${card.title}`,
    "",
    `${card.date} · ${link(card.path)}`,
    "",
    mdxToMarkdown(readFileSync(join(process.cwd(), "src/content/blog", file), "utf8")),
    "",
  ]);

  return [
    llmsSummary(),
    "## Experience",
    "",
    ...experience,
    "## Skills",
    "",
    ...skills,
    "",
    "## Education",
    "",
    `${profile.education.degree}, ${profile.education.school}, ${profile.education.location}, ${profile.education.dates}`,
    "",
    "## Talks and workshops",
    "",
    ...talks,
    "## Open-source projects",
    "",
    ...projects,
    ...writing,
  ].join("\n");
}
