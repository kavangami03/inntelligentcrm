import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, factual comparison with Amadeus Delphi: price, users, focus and fit.

export const metadata = pageMetadata("/compare/delphi");

export default function Page() {
  return <InnerPage path="/compare/delphi" links={["/compare", "/pricing"]} />;
}
