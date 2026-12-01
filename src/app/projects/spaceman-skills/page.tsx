import Project from "@/content/spaceman-skills.mdx";
import { ContentWrapper } from "@/components/PortfolioLayout";
import { PageTransition } from "@/components/PageTransition";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, socialCards } from "@/lib/site-metadata";
import { pageGraph } from "@/lib/structured-data";

export const metadata = createPageMetadata(socialCards.spacemanSkills);

export default function Page() {
  return (
    <PageTransition>
      <JsonLd data={pageGraph("spacemanSkills")} />
      <ContentWrapper className="typography">
        <Project />
      </ContentWrapper>
    </PageTransition>
  );
}
