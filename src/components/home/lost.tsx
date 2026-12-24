import { FileText, Square, Table2 } from "lucide-react";
import type { ReactNode } from "react";
import { SectionHead } from "@/components/brand/headline";
import { Loop } from "@/components/brand/loop";
import { RichText } from "@/components/brand/rich-text";
import { lost } from "@/config/home-content";
import "./lost.css";

/** The pigeonholes behind a front desk, one for each place where work goes missing. */
const holes: { plate: string; things: ReactNode }[] = [
  {
    plate: "Front desk",
    things: (
      <>
        <div className="slip-back" />
        <div className="slip">
          <span>
            <b>Message for sales</b> 9:10
          </span>
          <span className="slip-text">Summit Engineering called. 40 rooms in May.</span>
          <span>
            <Square /> Passed on
          </span>
        </div>
        <svg className="bell" viewBox="0 0 64 50">
          <path d="M28 4h8v8h-8z" fill="var(--color-accent-500)" />
          <path d="M8 38a24 27 0 0 1 48 0Z" fill="var(--color-accent-300)" />
          <path
            d="M16 32a16 18 0 0 1 9-13"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="2" y="39" width="60" height="9" rx="4.5" fill="var(--color-accent-500)" />
        </svg>
      </>
    ),
  },
  {
    plate: "One inbox",
    things: (
      <>
        <div className="letter" />
        <div className="letter" />
        <div className="letter">
          <svg viewBox="0 0 150 88" preserveAspectRatio="none">
            <path
              d="M2 3 67 47q8 5 16 0L148 3"
              fill="none"
              stroke="var(--color-gray-200)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <b>Atlas Freight RFP</b>
          <span>9 days ago</span>
        </div>
      </>
    ),
  },
  {
    plate: "Binder",
    things: (
      <>
        <svg className="web" viewBox="0 0 100 80">
          <path
            d="M100 0 8 6M100 0 30 38M100 0 62 66M100 0 94 76M72 2Q66 12 79 15 76 24 87 23 88 30 97 29M46 4Q38 21 57 28 55 41 74 44 76 55 95 53M22 5Q10 30 38 40 40 57 64 61 72 74 94 72"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <i className="spine" />
        <i className="spine" />
        <div className="binder">
          <span>
            <b>Marketing plan</b>
            Last opened January 12
          </span>
        </div>
      </>
    ),
  },
  {
    plate: "Spreadsheet",
    things: (
      <>
        <div className="sheet-back" />
        <div className="sheet-doc">
          <b>
            <Table2 /> sales_report_v7_final
          </b>
          <div>
            {Array.from({ length: 16 }, (_, i) => (
              <i key={i} data-on={i % 5 === 0 || i % 7 === 2 || undefined} />
            ))}
          </div>
        </div>
        <svg className="clock" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="30"
            fill="#ffffff"
            stroke="var(--color-accent-500)"
            strokeWidth="4"
          />
          <path
            d="M32 8v4M32 52v4M8 32h4M52 32h4"
            stroke="var(--color-gray-400)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="hour"
            d="M32 32V19"
            stroke="var(--color-gray-950)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            className="minute"
            d="M32 32V13"
            stroke="var(--color-brand-800)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </>
    ),
  },
];

/** The same work, found again. Sample names and figures, as in the other product drawings. */
const found = [
  ["Summit Engineering", "40 rooms in May", "MR"],
  ["Atlas Freight RFP", "Reply due today", "DK"],
  ["Lake Weddings", "28 rooms, June 20", "MR"],
  ["Harbor Medical", "Rate agreed for 2027", "SM"],
];

/**
 * Four pigeonholes with lost work, and one screen that has all of it. A light moves from hole to
 * hole; the line on the screen where that work belongs lights up with it.
 */
export function Lost() {
  const [answer, list] = lost.answer.split(/(?<=:) /);
  const words = list.replace(".", "").split(", ");
  return (
    <section className="section theme-dark" aria-labelledby="lost-title">
      <div className="container-site">
        <SectionHead id="lost-title" text={lost.title} />
        <Loop steps={4} every={3200} className="lost">
          <ul className="rack">
            {lost.story.map((sentence, i) => (
              <li key={sentence}>
                <div aria-hidden className="hole">
                  <div className="things">{holes[i].things}</div>
                  <i className="dusk" />
                  <b className="plate">{holes[i].plate}</b>
                </div>
                <p>{sentence}</p>
              </li>
            ))}
          </ul>
          <p className="lost-aside">
            <RichText parts={lost.aside} />
          </p>
          <div className="found">
            <p>{answer}</p>
            <div className="found-screen">
              <div aria-hidden className="found-head">
                <b>What sales is working on</b> Today
              </div>
              <ul>
                {words.map((word, i) => (
                  <li key={word}>
                    <span className="found-word">{word}</span>
                    <span className="sr-only">{i < words.length - 1 ? "," : "."}</span>
                    <span aria-hidden className="found-name">
                      <b>{found[i][0]}</b> {found[i][1]}
                    </span>
                    <i aria-hidden>{found[i][2]}</i>
                  </li>
                ))}
              </ul>
              <div aria-hidden className="found-plan">
                <FileText /> <b>Marketing plan</b> Opened today
              </div>
            </div>
          </div>
        </Loop>
      </div>
    </section>
  );
}
