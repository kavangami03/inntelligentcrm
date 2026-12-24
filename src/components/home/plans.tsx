import { SectionHead } from "@/components/brand/headline";
import { Keep } from "@/components/brand/keep";
import { Button } from "@/components/ui/button";
import { plans } from "@/config/home-content";
import { cn } from "@/lib/utils";
import "./plans.css";

/** Two plans side by side, each with everything the price depends on. Also used on the pricing page. */
export function PlanCards() {
  const { names, labels, bestFor, monthly, yearly, saving, rows, cta, note } = plans;
  return (
    <>
      <div className="plans">
        {names.map((name, i) => (
          <article
            key={name}
            className={cn("plan", i === 1 && "theme-brand")}
            aria-labelledby={`plan-${i}`}
          >
            <h3 id={`plan-${i}`} className="type-h3">
              {name}
            </h3>
            <p>
              {labels.bestFor}: <Keep>{bestFor[i]}</Keep>
            </p>
            <dl className="plan-prices">
              <div>
                <dt>{labels.monthly}</dt>
                <dd>
                  <b>{monthly[i]}</b> per hotel
                </dd>
              </div>
              <div>
                <dt>{labels.yearly}</dt>
                <dd>
                  <b>{yearly[i]}</b> per hotel <span>(saves {saving[i]} a year)</span>
                </dd>
              </div>
            </dl>
            <dl className="plan-rows">
              {rows.map(({ feature, cells }) => (
                <div key={feature}>
                  <dt>{feature}</dt>
                  <dd>{cells[i]}</dd>
                </div>
              ))}
            </dl>
            <Button href={cta.href} hint={`for ${name}`}>
              {cta.label}
            </Button>
          </article>
        ))}
      </div>
      <p className="plans-note">
        <Keep>{note}</Keep>
      </p>
    </>
  );
}

export function Plans() {
  return (
    <section className="section" aria-labelledby="plans-title">
      <div className="container-site">
        <SectionHead id="plans-title" text={plans.title} breakBefore="one price" />
        <PlanCards />
        <p className="section-end">
          <Button href={plans.link.href} variant="outline">
            {plans.link.label}
          </Button>
        </p>
      </div>
    </section>
  );
}
