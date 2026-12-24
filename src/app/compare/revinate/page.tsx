import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Explains the two categories honestly: Revinate is guest marketing, INNtelligent is hotel sales.

export const metadata = pageMetadata("/compare/revinate");

export default function Page() {
  return (
    <InnerPage
      path="/compare/revinate"
      links={["/resources/what-is-a-hotel-sales-crm", "/compare"]}
    />
  );
}
