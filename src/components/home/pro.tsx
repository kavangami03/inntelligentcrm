import Image from "next/image";
import { Headline } from "@/components/brand/headline";
import { InView } from "@/components/brand/in-view";
import { Button } from "@/components/ui/button";
import { pro } from "@/config/home-content";
import night from "@/assets/home/hotel-at-night.jpg";
import "./pro.css";

/** Say nothing here about Pro's features, dates or price until the client confirms them. */
export function Pro() {
  return (
    <section className="container-site" aria-labelledby="pro-title">
      <div className="pro inset theme-dark">
        <div className="pro-copy">
          <p className="pro-label">{pro.label}</p>
          <Headline id="pro-title" text={pro.title} />
          <p className="pro-text">{pro.text}</p>
          <Button href={pro.cta.href} size="lg">
            {pro.cta.label}
          </Button>
        </div>
        <InView className="pro-night">
          <Image
            src={night}
            alt={pro.photo}
            fill
            sizes="(max-width: 767px) 170vw, 95vw"
            quality={75}
          />
        </InView>
      </div>
    </section>
  );
}
