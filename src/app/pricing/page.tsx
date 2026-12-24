import { PlanCards } from "@/components/home/plans";
import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Show both plans ($79 INNtelligent Hotel, $134 INNterprise Hotel), unlimited users, no long contracts, a plan comparison, the Pro teaser and pricing FAQs.

export const metadata = pageMetadata("/pricing");

export default function Page() {
  return (
    <InnerPage path="/pricing">
      <section className="section" aria-label="Plans">
        <div className="container-site">
          <PlanCards />
        </div>
      </section>
    </InnerPage>
  );
}
