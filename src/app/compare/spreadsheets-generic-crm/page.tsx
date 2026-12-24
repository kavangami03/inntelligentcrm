import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: For teams on Excel, Salesforce or HubSpot who want a hotel-specific tool.

export const metadata = pageMetadata("/compare/spreadsheets-generic-crm");

export default function Page() {
  return (
    <InnerPage
      path="/compare/spreadsheets-generic-crm"
      links={["/resources/what-is-a-hotel-sales-crm", "/compare"]}
    />
  );
}
