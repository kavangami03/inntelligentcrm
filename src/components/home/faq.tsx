import { SectionHead } from "@/components/brand/headline";
import { TextLink } from "@/components/brand/text-link";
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
          <TextLink href={faq.link.href}>{faq.link.label}</TextLink>
        </p>
      </div>
    </section>
  );
}
