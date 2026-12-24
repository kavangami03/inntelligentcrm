import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeftRight, Check, ConciergeBell, Copy, StickyNote, UserPlus } from "lucide-react";
import { SectionHead } from "@/components/brand/headline";
import { Button } from "@/components/ui/button";
import { several } from "@/config/home-content";
import riverside from "@/assets/home/hotel-riverside.jpg";
import lakeside from "@/assets/home/hotel-lakeside.jpg";
import palm from "@/assets/home/hotel-palm.jpg";
import { CopyDemo } from "./copy-demo";
import "./several.css";

/** Sample hotels, and the part of each photo that stays in view. */
const hotels = [
  { name: "Riverside Inn", photo: riverside, at: "78% 60%" },
  { name: "Lakeside Suites", photo: lakeside, at: "46% 40%" },
  { name: "Palm Bay Inn", photo: palm, at: "20% 50%" },
];
const icons = [Copy, ArrowLeftRight, ConciergeBell, UserPlus];

/** Three hotels in one picture: the account of the first is copied to the other two. */
export function Several() {
  const { quote, link } = several;
  return (
    <section className="bg-surface section" aria-labelledby="several-title">
      <div className="container-site">
        <SectionHead id="several-title" text={several.title} intro={several.text} />

        <CopyDemo role="img" aria-label={several.picture} className="hotels">
          {hotels.map(({ name, photo, at }, i) => (
            <div key={name} className="hotel" style={{ "--i": i } as CSSProperties}>
              <div className="hotel-photo">
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 80vw, 45vw"
                  quality={75}
                  placeholder="blur"
                  style={{ objectPosition: at }}
                />
              </div>
              <div className="account">
                <span className="account-hotel">{name}</span>
                <b>Summit Engineering</b>
                <span className="account-with">
                  <span>
                    <i>EP</i>
                    <i>JR</i>
                    <i>TW</i>3 contacts
                  </span>
                  <span>
                    <StickyNote /> 12 notes
                  </span>
                </span>
                {i === 0 ? (
                  <span className="account-go">
                    <Copy /> Copy to 2 hotels
                  </span>
                ) : (
                  <span className="account-done">
                    <span>
                      <Check /> Copied
                    </span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </CopyDemo>

        <ul className="several-points">
          {several.points.map(({ lead, text }, i) => {
            const Icon = icons[i];
            return (
              <li key={lead}>
                <Icon aria-hidden />
                <p>
                  <b>{lead}</b> {text}
                </p>
              </li>
            );
          })}
        </ul>

        <figure className="several-quote">
          <blockquote>“{quote.text}”</blockquote>
          <figcaption>
            <b>{quote.name}</b>, {quote.role}
          </figcaption>
        </figure>
        <p className="section-end">
          <Button href={link.href} variant="outline">
            {link.label}
          </Button>
        </p>
      </div>
    </section>
  );
}
