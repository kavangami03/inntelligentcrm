import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: How to build a hotel sales and marketing plan (links to Map to Success).

export const metadata = pageMetadata("/resources/hotel-sales-plan");

export default function Page() {
  return (
    <InnerPage
      path="/resources/hotel-sales-plan"
      links={["/features/hotel-marketing-plan", "/resources/templates"]}
    />
  );
}
