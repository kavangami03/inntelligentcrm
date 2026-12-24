import { InnerPage } from "@/components/sections/inner-page";
import { contactLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// Planned: Start a plan online (existing page, refreshed).

const [phone, email] = contactLinks;

export const metadata = pageMetadata("/sign-up");

export default function Page() {
  return (
    <InnerPage
      path="/sign-up"
      cta={null}
      links={[
        { ...phone, note: "Call us" },
        { ...email, href: `${email.href}?subject=Sign%20up`, note: "Email us" },
        "/pricing",
      ]}
      linksTitle={null}
      closing={false}
    />
  );
}
