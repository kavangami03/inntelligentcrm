import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Real story with approved quotes and numbers.

export const metadata = pageMetadata("/customers/case-study-management-company");

export default function Page() {
  return (
    <InnerPage
      path="/customers/case-study-management-company"
      links={["/customers", "/hotel-types/management-companies"]}
    />
  );
}
