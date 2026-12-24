import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Free downloads: hotel sales plan, sales report, call report, lead sheet, prospecting email templates, group resume template, and a BEO template.

export const metadata = pageMetadata("/resources/templates");

export default function Page() {
  return <InnerPage path="/resources/templates" links={["/resources/hotel-sales-plan", "/blog"]} />;
}
