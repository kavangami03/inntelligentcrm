import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Fair, factual comparison with Event Temple: price, users, focus and fit.

export const metadata = pageMetadata("/compare/event-temple");

export default function Page() {
  return <InnerPage path="/compare/event-temple" links={["/compare", "/pricing"]} />;
}
