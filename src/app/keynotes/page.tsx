import Keynotes from "@/content/keynotes.mdx";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.keynotes);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("keynotes")} />
      <Keynotes />
    </PageTransition>
  );
}
