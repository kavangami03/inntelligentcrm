import { InnerPage } from "@/components/sections/inner-page";
import { contactLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// Planned: Phone, email and a short contact form.

const [phone, email] = contactLinks;

export const metadata = pageMetadata("/contact");

export default function Page() {
  return (
    <InnerPage
      path="/contact"
      cta={null}
      links={[{ ...phone, note: "Call us" }, { ...email, note: "Email us" }, "/demo"]}
      linksTitle={null}
      closing={false}
    />
  );
}
