import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, factual comparison with M1 Intel (Matrix): price, users, focus and fit.

export const metadata = pageMetadata("/compare/m1-intel");

export default function Page() {
  return <InnerPage path="/compare/m1-intel" links={["/compare", "/pricing"]} />;
}
