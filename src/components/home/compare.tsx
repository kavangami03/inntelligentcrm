import { Check, Link2 } from "lucide-react";
import type { CSSProperties } from "react";
import { Headline } from "@/components/brand/headline";
import { InView } from "@/components/brand/in-view";
import { Button } from "@/components/ui/button";
import { compare } from "@/config/home-content";
import "./compare.css";

const share = (percent: number) => ({ "--w": `${percent}%` }) as CSSProperties;

/** Copy beside a sketch of the comparison sheet. The sketch makes no claim about any product. */
export function Compare() {
  return (
    <section className="container-site" aria-labelledby="compare-title">
      <div className="compare inset bg-surface">
        <div>
          <Headline id="compare-title" text={compare.title} />
          <p>{compare.text}</p>
          <Button href={compare.link.href} variant="outline">
            {compare.link.label}
          </Button>
        </div>
        <InView aria-hidden className="compare-sheet">
          <div className="compare-own" />
          <span className="compare-head">
            <span />
            {compare.sheet.columns.map((column) => (
              <b key={column}>{column}</b>
            ))}
          </span>
          {compare.sheet.rows.map((row, r) => (
            <span key={row}>
              <b>{row}</b>
              {compare.sheet.columns.map((column, c) => (
                <i key={column} style={share([62, 46, 54, 40][(r + c * 2) % 4])} />
              ))}
            </span>
          ))}
          <span className="compare-foot">
            <span>
              <Link2 /> {compare.sheet.notes[0]}
            </span>
            <span>
              <Check /> {compare.sheet.notes[1]}
            </span>
          </span>
        </InView>
      </div>
    </section>
  );
}
