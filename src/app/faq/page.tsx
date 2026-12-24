import { Questions } from "@/components/home/questions";
import { InnerPage } from "@/components/sections/inner-page";
import { faq } from "@/config/home-content";
import { pageMetadata } from "@/lib/metadata";

// Planned: All common questions in one place (product, pricing, setup, security).

export const metadata = pageMetadata("/faq");

export default function Page() {
  return (
    <InnerPage path="/faq" links={["/pricing", "/tutorials", "/contact"]}>
      <section className="bg-surface section pt-0" aria-label="Questions and answers">
        <div className="container-site">
          <Questions items={faq.items} />
        </div>
      </section>
    </InnerPage>
  );
}
