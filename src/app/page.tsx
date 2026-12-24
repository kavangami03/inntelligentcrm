import { Compare } from "@/components/home/compare";
import { Facts } from "@/components/home/facts";
import { Faq } from "@/components/home/faq";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { Lost } from "@/components/home/lost";
import { Plans } from "@/components/home/plans";
import { Pro } from "@/components/home/pro";
import { Several } from "@/components/home/several";
import { Smart } from "@/components/home/smart";
import { Steps } from "@/components/home/steps";
import { Stories } from "@/components/home/stories";
import { What } from "@/components/home/what";
import { Who } from "@/components/home/who";
import { Why } from "@/components/home/why";
import { DemoCta } from "@/components/sections/demo-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { homeGraph } from "@/lib/schema";

export const metadata = pageMetadata("/");

/** Section order follows the content document of December 23, 2026. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <What />
      <Lost />
      <Who />
      <Several />
      <Features />
      <Smart />
      <Why />
      <Stories />
      <Plans />
      <Compare />
      <Steps />
      <Pro />
      <Faq />
      <DemoCta />
      <JsonLd data={homeGraph()} />
    </>
  );
}
