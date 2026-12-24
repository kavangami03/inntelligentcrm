import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Plain definitions of hotel sales terms: LNR, RFP, SMERF, group pace and pace reports, group resume, room block, BEO, comp set, suspect vs prospect.

export const metadata = pageMetadata("/resources/glossary");

export default function Page() {
  return (
    <InnerPage
      path="/resources/glossary"
      links={["/resources/what-is-a-hotel-sales-crm", "/faq"]}
    />
  );
}
