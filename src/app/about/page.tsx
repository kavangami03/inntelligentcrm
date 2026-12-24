import { Facts } from "@/components/home/facts";
import { InnerPage } from "@/components/sections/inner-page";
import { pageMetadata } from "@/lib/metadata";

// Planned: Built by hotel sales people: My Hospitality Sales Pro's ~20 years, the team, founding year.

export const metadata = pageMetadata("/about");

export default function Page() {
  return (
    <InnerPage path="/about" links={["/customers", "/contact"]} linksTitle="Related pages">
      <div className="pt-section">
        <Facts />
      </div>
    </InnerPage>
  );
}
