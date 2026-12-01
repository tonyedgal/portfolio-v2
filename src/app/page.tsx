import Home from "@/content/home.mdx";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { profile } from "@/lib/profile";
import { pageGraph } from "@/lib/structured-data";

// search results get the full profile line with both names; the share card keeps its short text
export const metadata = { ...createPageMetadata(socialCards.home), description: profile.description };

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("home")} />
      <Home />
    </PageTransition>
  );
}
