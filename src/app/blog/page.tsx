import Blog from "@/content/blog.mdx";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.blog);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("blog")} />
      <Blog />
    </PageTransition>
  );
}
