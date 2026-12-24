import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, factual comparison with Thynk: price, users, focus and fit.

export const metadata = pageMetadata("/compare/thynk");

export default function Page() {
  return <InnerPage path="/compare/thynk" links={["/compare", "/pricing"]} />;
}
