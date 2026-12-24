import { InnerPage } from "@/components/sections/inner-page";
import { pagesBelow } from "@/config/pages";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, side-by-side view of hotel sales CRMs and how INNtelligent fits.

export const metadata = pageMetadata("/compare");

export default function Page() {
  return <InnerPage path="/compare" links={pagesBelow("/compare")} linksTitle={null} />;
}
