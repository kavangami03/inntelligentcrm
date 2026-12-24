import Image, { type StaticImageData } from "next/image";
import { ArrowRight, BedDouble, Building2, Check, Presentation, Utensils } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { SectionHead } from "@/components/brand/headline";
import { Loop } from "@/components/brand/loop";
import { RichText } from "@/components/brand/rich-text";
import { Button } from "@/components/ui/button";
import { who } from "@/config/home-content";
import room from "@/assets/home/small-hotel-room.jpg";
import ballroom from "@/assets/home/full-service-event-space.jpg";
import frontDesk from "@/assets/home/front-desk-key-card.jpg";
import onTheWay from "@/assets/home/on-the-way.jpg";
import "./who.css";

type CardId = (typeof who.cards)[number]["id"];

const photos: Record<CardId, { src: StaticImageData; position: string }> = {
  select: { src: room, position: "50% 70%" },
  full: { src: ballroom, position: "50% 60%" },
  management: { src: frontDesk, position: "50% 45%" },
  regional: { src: onTheWay, position: "50% 4%" },
};

/* What the CRM does for each kind of hotel, as a small piece of the screen. Sample data. */
const snippets: Record<CardId, ReactNode> = {
  select: (
    <>
      <b>Today, 3 to do</b>
      {[
        ["Lead", "Bay Dental"],
        ["Account", "Summit Engineering"],
        ["LNR", "Harbor Medical"],
      ].map(([kind, name], i) => (
        <span key={name} className="fit-row" style={{ "--n": i } as CSSProperties}>
          <i className="fit-tick">
            <Check />
          </i>
          <span>{name}</span>
          <em className="fit-extra">{kind}</em>
        </span>
      ))}
    </>
  ),
  full: (
    <>
      <b>Gala dinner, June 12</b>
      {(
        [
          [BedDouble, "Rooms", "60 nights"],
          [Presentation, "Meeting", "Ballroom, 220"],
          [Utensils, "Catering", "Plated"],
        ] as const
      ).map(([Icon, what, detail], i) => (
        <span key={what} className="fit-row fit-part" style={{ "--n": i } as CSSProperties}>
          <Icon />
          <span>{what}</span>
          <em>{detail}</em>
        </span>
      ))}
    </>
  ),
  management: (
    <>
      <b>New lead at the front desk</b>
      <span className="fit-row">
        <Building2 />
        <span>Bay Dental</span>
        <em className="fit-extra">12 rooms a month</em>
      </span>
      <span className="press">
        <span>
          Send to regional sales <ArrowRight />
        </span>
        <span>
          <Check /> Sent to regional sales
        </span>
      </span>
    </>
  ),
  regional: (
    <>
      <b>My hotels</b>
      <span className="fit-hotels">
        {[
          ["Riverside Inn", "18 open"],
          ["Lakeside Suites", "12 open"],
          ["Palm Bay Inn", "9 open"],
        ].map(([name, open]) => (
          <span key={name} className="fit-row">
            <Building2 />
            <span>{name}</span>
            <em>{open}</em>
          </span>
        ))}
      </span>
    </>
  ),
};

/**
 * Four kinds of hotel on one panel, and a wide picture that belongs to the one whose turn it is.
 * Above its text floats what the CRM does for that kind of hotel.
 */
export function Who() {
  return (
    <section className="section" aria-labelledby="who-title">
      <div className="container-site">
        <SectionHead id="who-title" text={who.title} />
        <Loop steps={who.cards.length} every={6000}>
          <ul className="fit">
            {who.cards.map(({ id, title, text, link, alt }, i) => (
              <li key={id} data-at={i} data-on={i === 0 ? "" : undefined}>
                <div className="fit-scene">
                  <Image
                    src={photos[id].src}
                    alt={alt}
                    fill
                    sizes="(max-width: 767px) 86vw, 92vw"
                    quality={75}
                    placeholder="blur"
                    style={{ objectPosition: photos[id].position }}
                  />
                  <div aria-hidden className="fit-snippet">
                    {snippets[id]}
                  </div>
                </div>
                <div className="fit-text">
                  <h3 className="type-h4">{title}</h3>
                  <p>{text}</p>
                  <Button href={link.href} variant="quiet" size="sm">
                    {link.label}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Loop>
        <p className="fit-more">
          <RichText parts={who.more} />
        </p>
      </div>
    </section>
  );
}
