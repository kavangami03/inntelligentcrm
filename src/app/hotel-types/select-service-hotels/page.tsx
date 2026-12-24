import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: The core audience: hotels with small sales teams and little or no meeting space.

export const metadata = pageMetadata("/hotel-types/select-service-hotels");

export default function Page() {
  return (
    <InnerPage
      path="/hotel-types/select-service-hotels"
      links={["/pricing", "/hotel-types/independent-hotels"]}
    />
  );
}
