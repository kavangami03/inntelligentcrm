import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: A fair buyer's guide: what to look for in a hotel sales CRM, the main options, and the questions to ask any vendor.

export const metadata = pageMetadata("/resources/best-hotel-sales-crm");

export default function Page() {
  return <InnerPage path="/resources/best-hotel-sales-crm" links={["/compare", "/pricing"]} />;
}
