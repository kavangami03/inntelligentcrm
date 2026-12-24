import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Select (INNtelligent Hotel) and full (INNterprise Hotel) meeting and catering tools.

export const metadata = pageMetadata("/features/meeting-catering");

export default function Page() {
  return (
    <InnerPage
      path="/features/meeting-catering"
      links={["/hotel-types/full-service-hotels", "/pricing"]}
    />
  );
}
