import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: For a DOS who sells for several hotels at once.

export const metadata = pageMetadata("/hotel-types/regional-sales-teams");

export default function Page() {
  return (
    <InnerPage
      path="/hotel-types/regional-sales-teams"
      links={["/features/multi-property", "/features/sales-reports"]}
    />
  );
}
