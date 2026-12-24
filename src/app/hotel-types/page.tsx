import { InnerPage } from "@/components/sections/inner-page";
import { pagesBelow } from "@/config/pages";
import { pageMetadata } from "@/lib/metadata";

// Planned: Help each visitor find 'their' page quickly.

export const metadata = pageMetadata("/hotel-types");

export default function Page() {
  return <InnerPage path="/hotel-types" links={pagesBelow("/hotel-types")} linksTitle={null} />;
}
