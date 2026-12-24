import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Plan every sales call, site visit and follow-up on one calendar; activities the system builds for you.

export const metadata = pageMetadata("/features/sales-activities");

export default function Page() {
  return (
    <InnerPage
      path="/features/sales-activities"
      links={["/features/mobile-app", "/features/sales-reports"]}
    />
  );
}
