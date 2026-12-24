import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: The live marketing plan: market volume, top and target accounts, goals, comp set; PDF/Excel export.

export const metadata = pageMetadata("/features/hotel-marketing-plan");

export default function Page() {
  return (
    <InnerPage
      path="/features/hotel-marketing-plan"
      links={["/features/sales-reports", "/resources/hotel-sales-plan"]}
    />
  );
}
