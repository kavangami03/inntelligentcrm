import { InnerPage } from "@/components/sections/inner-page";
import { pagesBelow } from "@/config/pages";
import { pageMetadata } from "@/lib/metadata";

// Planned: What INNtelligent connects with today, and what is planned (e.g., guest messaging later).

export const metadata = pageMetadata("/integrations");

export default function Page() {
  return <InnerPage path="/integrations" links={pagesBelow("/integrations")} linksTitle={null} />;
}
