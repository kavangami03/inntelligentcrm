import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Real story with approved quotes and numbers.

export const metadata = pageMetadata("/customers/case-study-select-service");

export default function Page() {
  return (
    <InnerPage
      path="/customers/case-study-select-service"
      links={["/customers", "/hotel-types/select-service-hotels"]}
    />
  );
}
