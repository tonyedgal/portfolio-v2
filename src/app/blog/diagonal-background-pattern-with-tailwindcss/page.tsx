import { ContentWrapper } from "@/components/PortfolioLayout";
import { PageTransition } from "@/components/PageTransition";
import Article from "@/content/blog/diagonal-background-pattern-with-tailwindcss.mdx";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.diagonalPattern);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("diagonalPattern")} />
      <ContentWrapper className="typography">
        <Article />
      </ContentWrapper>
    </PageTransition>
  );
}
