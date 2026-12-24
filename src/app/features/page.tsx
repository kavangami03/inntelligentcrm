import { Smart } from "@/components/home/smart";
import { InnerPage, PageLinks } from "@/components/sections/inner-page";
import { pagesBelow } from "@/config/pages";
import { pageMetadata } from "@/lib/metadata";

// Planned: One page that shows every module at a glance and links to each feature page (replaces today's S.M.A.R.T. page).

export const metadata = pageMetadata("/features");

export default function Page() {
  return (
    <InnerPage path="/features">
      <PageLinks links={pagesBelow("/features")} label="All features" />
      <div className="pb-section">
        <Smart />
      </div>
    </InnerPage>
  );
}
