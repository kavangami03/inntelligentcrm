import Image from "next/image";
import { Check, Lightbulb, Phone, UserRound } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { SectionHead } from "@/components/brand/headline";
import { Loop } from "@/components/brand/loop";
import { TextLink } from "@/components/brand/text-link";
import { StackCards } from "@/components/motion/stack-cards";
import { plans, why } from "@/config/home-content";
import { cn } from "@/lib/utils";
import clients from "@/assets/home/salesperson-with-clients.jpg";
import { turn } from "./screens/parts";
import "./why.css";

const vars = (values: Record<`--${string}`, number>) => values as CSSProperties;

/** Made by people who sell hotels: at work, and the name badge of the company behind the CRM. */
const people = (
  <Loop steps={2} every={2600} className="why-scene why-people">
    <Image
      src={clients}
      alt={why.alt}
      fill
      sizes="(max-width: 1023px) 92vw, 56vw"
      quality={75}
      placeholder="blur"
    />
    <div aria-hidden className="badge">
      <i />
      <span>
        <b>{why.badge.company}</b>
        <strong>{why.badge.years}</strong>
        {why.badge.what}
      </span>
    </div>
  </Loop>
);

/** Easy to pick up: a call comes in, and the tips have the questions for this kind of customer. */
const tips = (
  <Loop steps={why.tips.calls.length} every={5200} className="why-scene why-tips">
    <div role="img" aria-label={why.tips.alt} className="call">
      {why.tips.calls.map(({ segment, says, questions }, i) => (
        <div key={segment} {...turn(i, why.tips.calls.length)}>
          <span className="call-says">
            <i>
              <Phone />
            </i>
            <span>
              {segment}
              <b>{says}</b>
            </span>
          </span>
          <span className="call-tip">
            <b>
              <Lightbulb /> {why.tips.title}
            </b>
            {questions.map((question, n) => (
              <span key={question} style={vars({ "--n": n })}>
                <i>
                  <Check />
                </i>
                {question}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  </Loop>
);

/** You know the price: more and more users join, and it stays the same. */
const crowd = [1, 5, 14, 48];
/** Three rows, the last one in front, wider than the card. Each person joins in a certain step. */
const rows = [17, 16, 15].map((size, row, all) => {
  const before = all.slice(0, row).reduce((sum, n) => sum + n, 0);
  return Array.from({ length: size }, (_, i) => before + i);
});
/** From the middle of the front row to the ends of the back row */
const joins = (() => {
  const place = new Map<number, number>();
  rows
    .flatMap((row, r) =>
      row.map((id, i) => ({ id, far: Math.abs(i - (row.length - 1) / 2) + (2 - r) * 2.5 })),
    )
    .sort((a, b) => a.far - b.far || a.id - b.id)
    .forEach(({ id }, order) => place.set(id, order));
  return place;
})();

const price = (
  <Loop steps={5} every={2200} start={4} className="why-scene why-price">
    <div aria-hidden className="price-tags">
      {plans.names.map((name, i) => (
        <span key={name}>
          {name}
          <b>{plans.monthly[i]}</b>
          {why.price.unit}
        </span>
      ))}
    </div>
    <div aria-hidden className="price-users">
      {[...crowd.map((n) => (n === 1 ? "1 user" : `${n} users`)), why.price.users].map(
        (label, i, all) => (
          <span key={label} {...turn(i, all.length, 4)}>
            <UserRound />
            {label}
          </span>
        ),
      )}
    </div>
    <div aria-hidden className="crowd">
      {rows.map((row, r) => (
        <span key={r}>
          {row.map((id) => {
            const order = joins.get(id) ?? 0;
            const step = crowd.findIndex((n) => order < n);
            return (
              <i
                key={id}
                data-first={order === 0 || undefined}
                style={vars({ "--g": step, "--n": order - (crowd[step - 1] ?? 0) })}
              />
            );
          })}
        </span>
      ))}
    </div>
  </Loop>
);

const pictures: ReactNode[] = [people, tips, price];

/** Three reasons, each a world of its own, that slide over each other like a deck of cards. */
export function Why() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container-site">
        <SectionHead id="why-title" text={why.title} />
        <StackCards className="why">
          {why.reasons.map(({ title, text, link, quote }, i) => (
            <li key={title} style={vars({ "--i": i })}>
              <div className={cn("why-card", i === 2 && "theme-dark")}>
                <div className="why-text">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {link && <TextLink href={link.href}>{link.label}</TextLink>}
                  {quote && (
                    <figure>
                      <blockquote>“{quote.text}”</blockquote>
                      <figcaption>
                        <b>{quote.name}</b>, {quote.role}
                      </figcaption>
                    </figure>
                  )}
                </div>
                {pictures[i]}
                <i data-shade aria-hidden />
              </div>
            </li>
          ))}
        </StackCards>
      </div>
    </section>
  );
}
