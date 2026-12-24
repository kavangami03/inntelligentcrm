import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import { SectionHead } from "@/components/brand/headline";
import { InView } from "@/components/brand/in-view";
import { Button } from "@/components/ui/button";
import { steps } from "@/config/home-content";
import "./steps.css";

const nth = (i: number) => ({ "--i": i }) as CSSProperties;
const days = Array.from({ length: 30 }, (_, i) => i + 1);

/* The drawings repeat the steps in pictures with sample data, so they are hidden from assistive tech */

function Calendar() {
  return (
    <div className="step-card">
      <span className="step-month">
        <ChevronLeft /> June <ChevronRight />
      </span>
      <span className="step-days">
        {[..."SMTWTFS"].map((day, i) => (
          <b key={i}>{day}</b>
        ))}
        {days.map((day) => (
          <span key={day} data-on={day === 11 || undefined}>
            {day}
          </span>
        ))}
      </span>
      <span className="step-time">
        <Check /> 10:00 AM
      </span>
    </div>
  );
}

function Dial() {
  return (
    <div className="step-dial">
      <svg viewBox="0 0 200 200">
        {days.map((day, i) => (
          <rect
            key={day}
            x="97"
            y="3"
            width="6"
            height="23"
            rx="3"
            transform={`rotate(${i * 12} 100 100)`}
            style={nth(i)}
          />
        ))}
      </svg>
      <span>
        <b>30</b> days
      </span>
    </div>
  );
}

function PlanSwitch() {
  return (
    <div className="step-card step-plan">
      <span className="step-switch">
        <span>Monthly</span>
        <span data-on>Yearly</span>
      </span>
      {["Riverside Inn", "Lakeside Suites"].map((hotel) => (
        <span key={hotel} className="step-hotel">
          {hotel}
          <i>
            <Check />
          </i>
        </span>
      ))}
      <span className="step-team">
        {["EP", "JR", "TW", "MR", "DK"].map((user, i) => (
          <i key={user} style={nth(i)}>
            {user}
          </i>
        ))}
        <i>
          <Plus />
        </i>
      </span>
    </div>
  );
}

const drawings = [Calendar, Dial, PlanSwitch];

/** Three steps on one path, each with a small drawing. */
export function Steps() {
  return (
    <section className="section" aria-labelledby="steps-title">
      <div className="container-site">
        <SectionHead id="steps-title" text={steps.title} />
        <ol className="steps">
          {steps.items.map(({ title, text }, i) => {
            const Drawing = drawings[i];
            return (
              <li key={title}>
                <InView aria-hidden className="step-art">
                  <Drawing />
                </InView>
                <h3 className="type-h3">
                  <span aria-hidden>{i + 1}</span>
                  {title}
                </h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ol>
        <p className="section-end">
          <Button href={steps.cta.href} size="lg">
            {steps.cta.label}
          </Button>
        </p>
      </div>
    </section>
  );
}
