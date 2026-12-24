import { InnerPage } from "@/components/sections/inner-page";
import { contactLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// Planned: Short form plus a calendar to book a live demo.

const [phone, email] = contactLinks;

export const metadata = pageMetadata("/demo");

export default function Page() {
  return (
    <InnerPage
      path="/demo"
      cta={null}
      links={[
        { ...phone, note: "Call us" },
        { ...email, href: `${email.href}?subject=Book%20a%20demo`, note: "Email us" },
      ]}
      linksTitle={null}
      closing={false}
    />
  );
}
