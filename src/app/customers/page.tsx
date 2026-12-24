import { StoryList } from "@/components/home/stories";
import { InnerPage } from "@/components/sections/inner-page";
import { several, stories, why } from "@/config/home-content";
import { pagesBelow } from "@/config/pages";
import { pageMetadata } from "@/lib/metadata";

// Planned: Logos (with permission), reviews, ratings and stories in one place.

const quotes = [
  ...stories.quotes,
  ...[several.quote, why.reasons[1].quote!].map(({ text, ...person }) => ({
    quote: text,
    ...person,
  })),
];

export const metadata = pageMetadata("/customers");

export default function Page() {
  return (
    <InnerPage path="/customers" links={pagesBelow("/customers")} linksTitle="Case studies">
      <section className="bg-surface section pt-0" aria-label="Customer quotes">
        <div className="container-site">
          <StoryList quotes={quotes} />
        </div>
      </section>
    </InnerPage>
  );
}
