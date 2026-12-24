import { InnerPage } from "@/components/sections/inner-page";
import { videos } from "@/config/articles";
import { pageMetadata } from "@/lib/metadata";

// Planned: Build suspects, prioritize, assign and convert them into accounts, including front-desk leads sent to the sales team.

export const metadata = pageMetadata("/features/lead-management");

export default function Page() {
  return (
    <InnerPage
      path="/features/lead-management"
      links={["/features/accounts-contacts", "/features/sales-reports", videos.leads]}
    />
  );
}
