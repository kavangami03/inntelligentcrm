import { InnerPage } from "@/components/sections/inner-page";
import { articles } from "@/config/articles";
import { pageMetadata } from "@/lib/metadata";

// Planned: Existing 11 posts refreshed, plus new posts and MHSP-contributed articles.

export const metadata = pageMetadata("/blog");

export default function Page() {
  return <InnerPage path="/blog" cta={null} links={articles} linksTitle={null} />;
}
