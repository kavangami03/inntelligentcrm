import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Pillar guide that answers the basic question AI tools and Google get asked.

export const metadata = pageMetadata("/resources/what-is-a-hotel-sales-crm");

export default function Page() {
  return (
    <InnerPage
      path="/resources/what-is-a-hotel-sales-crm"
      links={["/compare/revinate", "/resources/best-hotel-sales-crm", "/faq"]}
    />
  );
}
