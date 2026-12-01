import Projects from "@/content/projects.mdx";
import { ContentWrapper } from "@/components/PortfolioLayout";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.projects);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("projects")} />
      <ContentWrapper className="typography">
        <Projects />
      </ContentWrapper>
    </PageTransition>
  );
}
