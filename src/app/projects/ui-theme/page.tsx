import Project from "@/content/ui-theme.mdx";
import { ContentWrapper } from "@/components/PortfolioLayout";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.uiTheme);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("uiTheme")} />
      <ContentWrapper className="typography">
        <Project />
      </ContentWrapper>
    </PageTransition>
  );
}
