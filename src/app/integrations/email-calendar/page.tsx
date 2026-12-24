import { InnerPage } from "@/components/sections/inner-page";
import { videos } from "@/config/articles";
import { pageMetadata } from "@/lib/metadata";

// Planned: How INNtelligent works with your email and calendar. (To be confirmed against what is real today.)

export const metadata = pageMetadata("/integrations/email-calendar");

export default function Page() {
  return (
    <InnerPage
      path="/integrations/email-calendar"
      links={[videos.gmail, videos.microsoft, "/features/sales-activities"]}
    />
  );
}
