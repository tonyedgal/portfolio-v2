import Experience from "@/content/experience.mdx";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.experience);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("experience")} />
      <Experience />
    </PageTransition>
  );
}
