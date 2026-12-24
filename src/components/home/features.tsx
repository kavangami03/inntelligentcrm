import Link from "next/link";
import { ArrowRight, Mail, Smartphone, UserSearch } from "lucide-react";
import type { ComponentType } from "react";
import { SectionHead } from "@/components/brand/headline";
import { Loop } from "@/components/brand/loop";
import { StillButton } from "@/components/brand/still-button";
import { Button } from "@/components/ui/button";
import { features } from "@/config/home-content";
import {
  GridPanel,
  LeadsPanel,
  PlanPanel,
  RevenuePanel,
  RoomsPanel,
  TodayPanel,
  todayStart,
} from "./screens/panels";
import "./screens/scenes.css";
import "./features.css";

type FeatureId = (typeof features.items)[number]["id"];

/** The scene of each card. The lengths differ, so the six never change at the same moment. */
const scenes: Record<
  FeatureId,
  { Screen: ComponentType<{ label: string }>; steps: number; every: number; start?: number }
> = {
  leads: { Screen: LeadsPanel, steps: 6, every: 3500 },
  calendar: { Screen: TodayPanel, steps: 8, every: 2600, start: todayStart },
  grid: { Screen: GridPanel, steps: 3, every: 3200 },
  plan: { Screen: PlanPanel, steps: 5, every: 2800 },
  revenue: { Screen: RevenuePanel, steps: 2, every: 3800 },
  meetings: { Screen: RoomsPanel, steps: 4, every: 3400 },
};
const extraIcons = [Smartphone, Mail, UserSearch];

/** Six questions a sales team asks. A small scene from the product answers each one, again and again. */
export function Features() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="container-site">
        <SectionHead id="features-title" text={features.title} intro={features.intro} />
        <ul className="tiles">
          {features.items.map(({ id, title, text, link, alt }) => {
            const { Screen, ...scene } = scenes[id];
            return (
              <li key={id}>
                <h3 className="type-h3">{title}</h3>
                <p>{text}</p>
                <Button href={link.href} variant="quiet" size="sm">
                  {link.label}
                </Button>
                <Loop className="tile-stage" {...scene}>
                  <Screen label={alt} />
                </Loop>
              </li>
            );
          })}
        </ul>
        <ul className="extras">
          {features.extras.map(({ title, text, href }, i) => {
            const Icon = extraIcons[i];
            return (
              <li key={href}>
                <Link href={href}>
                  <Icon aria-hidden />
                  <span>
                    <b>{title}</b> {text}
                  </span>
                  <ArrowRight aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="section-end">
          <Button href={features.link.href} variant="outline">
            {features.link.label}
          </Button>
          <StillButton />
        </div>
      </div>
    </section>
  );
}
