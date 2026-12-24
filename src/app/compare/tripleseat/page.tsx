import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, factual comparison with Tripleseat: price, users, focus and fit.

export const metadata = pageMetadata("/compare/tripleseat");

export default function Page() {
  return <InnerPage path="/compare/tripleseat" links={["/compare", "/pricing"]} />;
}
