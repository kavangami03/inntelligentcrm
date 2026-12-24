import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Real-time productivity, pipeline and revenue reports for DOS, GMs and owners.

export const metadata = pageMetadata("/features/sales-reports");

export default function Page() {
  return (
    <InnerPage
      path="/features/sales-reports"
      links={["/features/hotel-marketing-plan", "/features/multi-property"]}
    />
  );
}
