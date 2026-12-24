import { Keep } from "@/components/brand/keep";
import { facts } from "@/config/home-content";
import "./facts.css";

/** Four plain facts under the hero. */
export function Facts() {
  return (
    <section className="container-site" aria-label="INNtelligent CRM in short">
      <ul className="facts">
        {facts.map(({ title, text }) => (
          <li key={title}>
            <b>
              <Keep>{title}</Keep>
            </b>{" "}
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
