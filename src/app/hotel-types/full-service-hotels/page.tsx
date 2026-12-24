import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Hotels with meeting space and catering (INNterprise Hotel plan).

export const metadata = pageMetadata("/hotel-types/full-service-hotels");

export default function Page() {
  return (
    <InnerPage
      path="/hotel-types/full-service-hotels"
      links={["/features/meeting-catering", "/pricing"]}
    />
  );
}
