import { InnerPage } from "@/components/sections/inner-page";
import { videos } from "@/config/articles";
import { pageMetadata } from "@/lib/metadata";

// Planned: Existing tutorials, refreshed into a simple help page.

export const metadata = pageMetadata("/tutorials");

export default function Page() {
  return <InnerPage path="/tutorials" cta={null} links={Object.values(videos)} linksTitle={null} />;
}
