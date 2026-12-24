import { Quote } from "lucide-react";
import { SectionHead } from "@/components/brand/headline";
import { Button } from "@/components/ui/button";
import { stories } from "@/config/home-content";
import "./stories.css";

type Story = { quote: string; name: string; role: string };

/** Customer quotes: the first one large, the rest around it. The customers page shows more of them. */
export function StoryList({ quotes }: { quotes: readonly Story[] }) {
  return (
    <ul className="stories">
      {quotes.map(({ quote, name, role }, i) => (
        <li key={name}>
          <figure className={i === 0 ? "theme-brand" : undefined}>
            {i === 0 && <Quote aria-hidden />}
            <blockquote>“{quote}”</blockquote>
            <figcaption>
              <b>{name}</b> {role}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Stories() {
  return (
    <section className="bg-surface section" aria-labelledby="stories-title">
      <div className="container-site">
        <SectionHead id="stories-title" text={stories.title} />
        <StoryList quotes={stories.quotes} />
        <p className="section-end">
          <Button href={stories.link.href} variant="outline">
            {stories.link.label}
          </Button>
        </p>
      </div>
    </section>
  );
}
