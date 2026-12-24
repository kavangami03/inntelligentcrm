import { InnerPage } from "@/components/sections/inner-page";
import { pro } from "@/config/home-content";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// Planned: Teaser for the upcoming Pro version: what's coming, a design preview, and a 'Join the waitlist' form.

export const metadata = pageMetadata("/pro");

export default function Page() {
  return (
    <InnerPage
      path="/pro"
      cta={{
        ...pro.cta,
        href: `mailto:${site.contact.email}?subject=INNtelligent%20Pro%20waitlist`,
      }}
    />
  );
}
