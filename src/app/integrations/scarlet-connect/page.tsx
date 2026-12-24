import { InnerPage } from "@/components/sections/inner-page";
import { articles } from "@/config/articles";
import { pageMetadata } from "@/lib/metadata";

// Planned: The prospecting integration launched in Oct 2024.

export const metadata = pageMetadata("/integrations/scarlet-connect");

export default function Page() {
  return (
    <InnerPage
      path="/integrations/scarlet-connect"
      links={[articles[0], "/features/lead-management"]}
    />
  );
}
