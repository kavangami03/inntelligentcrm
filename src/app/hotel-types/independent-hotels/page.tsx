import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Owner-run hotels that need an easy, affordable sales system.

export const metadata = pageMetadata("/hotel-types/independent-hotels");

export default function Page() {
  return (
    <InnerPage
      path="/hotel-types/independent-hotels"
      links={["/hotel-types/select-service-hotels", "/pricing"]}
    />
  );
}
