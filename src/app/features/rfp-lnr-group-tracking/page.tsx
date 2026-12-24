import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Report grids that show the value of every RFP, LNR, group and meeting opportunity.

export const metadata = pageMetadata("/features/rfp-lnr-group-tracking");

export default function Page() {
  return (
    <InnerPage
      path="/features/rfp-lnr-group-tracking"
      links={["/features/meeting-catering", "/features/sales-reports"]}
    />
  );
}
