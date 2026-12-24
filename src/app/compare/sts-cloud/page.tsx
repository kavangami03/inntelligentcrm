import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, factual comparison with STS Cloud: price, users, focus and fit.

export const metadata = pageMetadata("/compare/sts-cloud");

export default function Page() {
  return <InnerPage path="/compare/sts-cloud" links={["/compare", "/pricing"]} />;
}
