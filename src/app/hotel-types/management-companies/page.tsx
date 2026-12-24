import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Portfolio view, regional sales teams, front-desk leads, unlimited users.

export const metadata = pageMetadata("/hotel-types/management-companies");

export default function Page() {
  return (
    <InnerPage
      path="/hotel-types/management-companies"
      links={["/features/multi-property", "/customers"]}
    />
  );
}
