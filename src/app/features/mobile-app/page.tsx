import { InnerPage } from "@/components/sections/inner-page";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// Planned: Your sales office in your pocket: log calls and update opportunities on the go.

const [iphone, android] = site.apps;

export const metadata = pageMetadata("/features/mobile-app");

export default function Page() {
  return (
    <InnerPage
      path="/features/mobile-app"
      links={[
        { ...iphone, note: "INNtelligent CRM for iPhone" },
        { ...android, note: "INNtelligent CRM for Android" },
        "/features/sales-activities",
      ]}
    />
  );
}
