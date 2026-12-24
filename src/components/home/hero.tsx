import Image, { type StaticImageData } from "next/image";
import { Headline } from "@/components/brand/headline";
import { Button } from "@/components/ui/button";
import { hero } from "@/config/home-content";
import call from "@/assets/home/hero-sales-call.jpg";
import client from "@/assets/home/hero-client-in-lounge.jpg";
import { DashboardScreen } from "./screens/dashboard";
import "./hero.css";

/** The copy on a light sky; below it the dashboard, between two people on a call. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container-site">
        <div className="hero-copy">
          <p className="hero-kicker">{hero.kicker}</p>
          <Headline as="h1" id="hero-title" text={hero.title} breakBefore="built" />
          <p className="hero-lead">{hero.lead}</p>
          <div className="actions">
            <Button href={hero.primary.href} size="lg">
              {hero.primary.label}
            </Button>
            <Button
              href={hero.secondary.href}
              size="lg"
              variant="outline"
              className="border-current/60"
            >
              {hero.secondary.label}
            </Button>
          </div>
          <p className="hero-notes">
            {hero.notes.map((note, i) => (
              <span key={note}>
                {i > 0 && <span> · </span>}
                <b>{note}</b>
              </span>
            ))}
          </p>
        </div>
        <div className="hero-stage">
          <Photo src={call} alt={hero.photos.call} />
          <div className="hero-screen">
            <DashboardScreen label={hero.screen} />
          </div>
          <Photo src={client} alt={hero.photos.client} />
        </div>
      </div>
    </section>
  );
}

function Photo({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <div className="hero-photo">
      <Image
        src={src}
        alt={alt}
        fill
        preload
        sizes="(max-width: 1023px) 50vw, 22vw"
        quality={75}
        placeholder="blur"
      />
    </div>
  );
}
