import { SectionHead } from "@/components/brand/headline";
import { Button } from "@/components/ui/button";
import { faq } from "@/config/home-content";
import { Questions } from "./questions";

/** The last questions before the call to action. The FAQ page uses the same list. */
export function Faq() {
  return (
    <section className="faq-band bg-surface section" aria-labelledby="faq-title">
      <div className="container-site">
        <SectionHead id="faq-title" text={faq.title} />
        <Questions items={faq.items} />
        <p className="section-end">
          <Button href={faq.link.href} variant="outline">
            {faq.link.label}
          </Button>
        </p>
      </div>
    </section>
  );
}
