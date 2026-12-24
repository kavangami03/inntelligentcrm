import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Corporate, project and LNR-heavy selling. (To be confirmed as a customer type.)

export const metadata = pageMetadata("/hotel-types/extended-stay-hotels");

export default function Page() {
  return (
    <InnerPage
      path="/hotel-types/extended-stay-hotels"
      links={["/features/lead-management", "/pricing"]}
    />
  );
}
