import Image, { type StaticImageData } from "next/image";
import {
  ChartColumn,
  Check,
  Hotel,
  type LucideIcon,
  MessageCircle,
  Mic,
  MonitorUp,
  MousePointer2,
  Phone,
  PhoneOff,
  Plus,
  Users,
  Video,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Headline } from "@/components/brand/headline";
import { Loop } from "@/components/brand/loop";
import { StillButton } from "@/components/brand/still-button";
import { turn } from "@/components/home/screens/parts";
import { Button } from "@/components/ui/button";
import { demoCta } from "@/config/home-content";
import { site } from "@/config/site";
import guest from "@/assets/home/demo-call-guest.jpg";
import presenter from "@/assets/home/demo-call-presenter.jpg";
import "./demo-cta.css";

const { questions } = demoCta;
const steps = questions.length;
const nth = (n: number) => ({ "--n": n }) as CSSProperties;

/** Closing call to action on every page: the copy beside a demo call that answers its questions. */
export function DemoCta() {
  const { phone, phoneHref, email } = site.contact;
  return (
    <section className="demo container-site" aria-labelledby="demo-cta-title">
      <Loop steps={steps} every={6000} className="demo-card">
        <div className="demo-text">
          <Headline id="demo-cta-title" text={demoCta.title} />
          <p>
            <Topics />
          </p>
          <div className="actions">
            <Button href={demoCta.cta.href} size="lg">
              {demoCta.cta.label}
            </Button>
            <Button href={phoneHref} size="lg" variant="outline" icon={Phone}>
              {`${demoCta.call} ${phone}`}
            </Button>
          </div>
          <p className="demo-mail">
            {demoCta.email} <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
        <div className="demo-call">
          <Call />
          <StillButton />
        </div>
      </Loop>
    </section>
  );
}

/** The text of the panel. The words that a question is about light up while it is answered. */
function Topics() {
  const parts: ReactNode[] = [];
  let rest: string = demoCta.text;
  questions.forEach(({ about }, i) => {
    const [before, after] = rest.split(about);
    parts.push(
      before,
      <b key={about} {...turn(i, steps)}>
        {about}
      </b>,
    );
    rest = after;
  });
  return [...parts, rest];
}

/** The call: a shared screen with sample data, the two people on it, and the question of the moment. */
function Call() {
  return (
    <div role="img" aria-label={demoCta.picture} className="meet">
      <div className="meet-top">
        <b>Live demo</b>
        <span className="meet-time" />
      </div>
      <div className="meet-screen">
        <Answer at={0} icon={Users} title="Your team" note="Unlimited users">
          <span className="meet-users">
            {[
              ["SM", "Sales manager"],
              ["DS", "Director of sales"],
              ["GM", "General manager"],
              ["FD", "Front desk"],
              ["RD", "Regional director"],
              ["CM", "Catering manager"],
              ["SC", "Sales coordinator"],
            ].map(([initials, role], n) => (
              <span key={role} style={nth(n)}>
                <i>{initials}</i>
                {role}
                <Check />
              </span>
            ))}
            <span className="meet-add" style={nth(7)}>
              <i>
                <Plus />
              </i>
              Add a user
            </span>
          </span>
        </Answer>
        <Answer at={1} icon={Hotel} title="Your hotels" note="All in one place">
          <span className="meet-hotels">
            {[
              ["Riverside Inn", "124 accounts", 78],
              ["Lakeside Suites", "96 accounts", 64],
              ["Palm Bay Inn", "141 accounts", 91],
            ].map(([name, accounts, goal], n) => (
              <span key={name} style={nth(n)}>
                <i>
                  <Hotel />
                </i>
                <span>
                  <b>{name}</b>
                  {accounts}
                </span>
                <span>
                  <b>{goal}%</b> of goal
                  <s style={{ "--v": Number(goal) / 100 } as CSSProperties} />
                </span>
              </span>
            ))}
          </span>
        </Answer>
        <Answer at={2} icon={ChartColumn} title="Monthly report" note="Ready to send">
          <span className="meet-totals">
            {[
              ["$84,000", "Prospect"],
              ["$38,200", "Definite"],
              ["264", "Activities"],
            ].map(([value, label], n) => (
              <span key={label} style={nth(n)}>
                <b>{value}</b>
                {label}
              </span>
            ))}
          </span>
          <span className="meet-bars">
            {[
              ["Jan", 42],
              ["Feb", 55],
              ["Mar", 48],
              ["Apr", 66],
              ["May", 78],
              ["Jun", 100],
            ].map(([month, value], n) => (
              <span key={month} style={nth(n)}>
                <s style={{ height: `${value}%` }} />
                {month}
              </span>
            ))}
          </span>
        </Answer>
        <MousePointer2 className="meet-pointer" />
      </div>
      <div className="meet-people">
        <Person src={presenter} speaks="answers" />
        <Person src={guest} speaks="asks" />
      </div>
      <div className="meet-ask">
        <MessageCircle />
        <span>
          {questions.map(({ ask }, i) => (
            <b key={ask} {...turn(i, steps)}>
              {ask}
            </b>
          ))}
        </span>
      </div>
      <div className="meet-controls">
        {[Mic, Video, MonitorUp, PhoneOff].map((Icon, i) => (
          <i key={i}>
            <Icon />
          </i>
        ))}
      </div>
    </div>
  );
}

/** One view of the shared screen. */
function Answer({
  at,
  icon: Icon,
  title,
  note,
  children,
}: {
  at: number;
  icon: LucideIcon;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <div className="meet-answer" {...turn(at, steps)}>
      <span className="meet-title">
        <Icon />
        <b>{title}</b>
        <span>
          <Check /> {note}
        </span>
      </span>
      {children}
    </div>
  );
}

/** A tile of the call. Its frame lights up in the part of each step in which this person speaks. */
function Person({ src, speaks }: { src: StaticImageData; speaks: "asks" | "answers" }) {
  return (
    <span className="meet-person">
      <Image src={src} alt="" fill sizes="(max-width: 767px) 44vw, 14rem" quality={75} />
      {questions.map((_, i) => (
        <i key={i} data-speaks={speaks} {...turn(i, steps)}>
          <s />
          <s />
          <s />
        </i>
      ))}
    </span>
  );
}
