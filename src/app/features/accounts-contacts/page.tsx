import { InnerPage } from "@/components/sections/inner-page";
import { videos } from "@/config/articles";
import { pageMetadata } from "@/lib/metadata";

// Planned: Every account, contact, note and activity in one place; copy accounts between hotels.

export const metadata = pageMetadata("/features/accounts-contacts");

export default function Page() {
  return (
    <InnerPage
      path="/features/accounts-contacts"
      links={["/features/multi-property", "/features/sales-activities", videos.accounts]}
    />
  );
}
