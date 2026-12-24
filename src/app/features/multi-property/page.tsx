import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Switch between hotels in seconds, copy contacts and accounts, unlimited users at every hotel.

export const metadata = pageMetadata("/features/multi-property");

export default function Page() {
  return (
    <InnerPage
      path="/features/multi-property"
      links={["/hotel-types/management-companies", "/hotel-types/regional-sales-teams"]}
    />
  );
}
