import { SectionHead } from "@/components/brand/headline";
import { InView } from "@/components/brand/in-view";
import { smart } from "@/config/home-content";
import "./smart.css";

/** Five bars, one for each letter, rising to the goal line. */
export function Smart() {
  return (
    <section className="smart-section bg-surface" aria-labelledby="smart-title">
      <div className="container-site">
        <SectionHead id="smart-title" text={smart.title} intro={smart.intro} />
        <InView className="smart-chart">
          <span aria-hidden className="smart-goal">
            <span>{smart.goalLine}</span>
          </span>
          <ul className="smart">
            {smart.goals.map(({ word, text }) => (
              <li key={word}>
                <span aria-hidden>{word[0]}</span>
                <p>
                  <b>{word}</b> {text}
                </p>
              </li>
            ))}
          </ul>
        </InView>
      </div>
    </section>
  );
}
