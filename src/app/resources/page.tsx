import { InnerPage } from "@/components/sections/inner-page";
import { pagesBelow } from "@/config/pages";
import { pageMetadata } from "@/lib/metadata";

// Planned: Front door to the blog, guides, templates, glossary and FAQs.

export const metadata = pageMetadata("/resources");

export default function Page() {
  return (
    <InnerPage
      path="/resources"
      links={[
        "/blog",
        "/faq",
        "/tutorials",
        ...pagesBelow("/resources"),
        "/integrations",
        "/customers",
      ]}
      linksTitle={null}
    />
  );
}
