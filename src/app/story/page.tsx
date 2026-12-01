import Story from "@/content/story.mdx";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.story);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("story")} />
      <div className="space-y-16 sm:space-y-24">
        <Story />
      </div>
    </PageTransition>
  );
}
