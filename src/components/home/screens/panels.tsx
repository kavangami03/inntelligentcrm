import { ArrowRight, Bell, Check, ChevronDown, FileDown, MapPin, Phone, Reply } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Seg, Swap, turn } from "./parts";
import "@/components/brand/loop.css";
import "./panels.css";

/**
 * Six close-ups of the product, one per feature card. All names and figures are sample data; they
 * stand in for real screenshots with demo data, which the client still has to supply.
 * Each panel is one image to assistive tech. In the header menu it is a still picture. On a feature
 * card it is a scene: <Loop> goes through the steps, and `scenes.css` moves the parts.
 */
export function Panel({
  label,
  title,
  aside,
  children,
}: {
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className="mini">
      <div className="mini-head">
        <b>{title}</b>
        {aside}
      </div>
      {children}
    </div>
  );
}

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const vars = (values: Record<`--${string}`, number | undefined>) => values as CSSProperties;

/** Parts of a whole, side by side: the shares in the first step, and in the second one if it differs. */
function Stack({ shares, then }: { shares: number[]; then?: number[] }) {
  const start = (list: number[], i: number) => list.slice(0, i).reduce((sum, n) => sum + n, 0);
  return (
    <i className="stack">
      {shares.map((share, i) => (
        <i
          key={i}
          data-b={i}
          style={vars({
            "--x0": start(shares, i) / 100,
            "--s0": share / 100,
            "--x1": then && start(then, i) / 100,
            "--s1": then && then[i] / 100,
          })}
        />
      ))}
    </i>
  );
}

/* ---------- 1. Leads: each one becomes an account, and the next one moves up ---------- */
const suspects = [
  ["Harbor Medical", "Corporate", "High", "MR"],
  ["State Youth Soccer", "Sports group", "High", "DK"],
  ["Lake Weddings", "Social", "Medium", "MR"],
  ["Atlas Freight", "Crew", "Low", "SM"],
  ["Metro Law", "Corporate", "High", "DK"],
  ["Choir Festival", "Group", "Medium", "SM"],
];

export function LeadsPanel({ label }: { label: string }) {
  return (
    <Panel label={label} title="Suspects" aside={<Seg items={["All", "Mine"]} on="All" />}>
      <div className="mini-rows leads">
        <i className="lens" />
        {suspects.map(([name, segment, level, owner], i) => (
          <div key={name} className="lead" {...turn(i, suspects.length)}>
            <span className="lead-row">
              <span className="mini-name">
                <b>{name}</b>
                {segment}
              </span>
              <i className="chip" data-level={level}>
                {level}
              </i>
              <i className="owner">{owner}</i>
            </span>
            <span className="press">
              <span>
                Turn into account <ArrowRight />
              </span>
              <span>
                <Check /> Account created
              </span>
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- 2. Today: one task after the other is due, then done. Then comes the next day ---------- */
const kinds = { Call: Phone, "Site visit": MapPin, "Follow-up": Reply };
type Task = [time: string, kind: keyof typeof kinds, who: string];
const days: Task[][] = [
  [
    ["9:00", "Call", "Harbor Medical"],
    ["11:00", "Site visit", "Summit Engineering"],
    ["2:00", "Follow-up", "State Youth Soccer"],
    ["3:30", "Call", "Northside College"],
  ],
  [
    ["9:30", "Follow-up", "Lake Weddings"],
    ["10:45", "Call", "Atlas Freight"],
    ["1:00", "Site visit", "Oak Travel"],
    ["4:00", "Call", "Bay Dental"],
  ],
];
const week: [day: string, date: number, others: number][] = [
  ["Mon", 4, 3],
  ["Tue", 5, 2],
  ["Wed", 6, 0],
  ["Thu", 7, 0],
  ["Fri", 8, 1],
];
/** The scene opens on the third task of the first day. */
export const todayStart = 2;
const taskTurn = (day: number, i: number) => turn(day * 4 + i, 8, todayStart);

export function TodayPanel({ label }: { label: string }) {
  return (
    <Panel label={label} title="Today" aside={<Seg items={["Day", "Week", "Month"]} on="Day" />}>
      <div className="today-week">
        {week.map(([day, date, others], d) => (
          <span key={day}>
            {day} <b>{date}</b>
            <span>
              {others
                ? Array.from({ length: others }, (_, i) => <i key={i} />)
                : days[d - 2].map(([time], i) => <i key={time} {...taskTurn(d - 2, i)} />)}
            </span>
          </span>
        ))}
      </div>
      <div className="days">
        {days.map((tasks, day) => (
          <div key={day} className="mini-rows">
            <i className="lens" />
            {tasks.map(([time, kind, who], i) => {
              const Icon = kinds[kind];
              return (
                <div key={who} className="task" {...taskTurn(day, i)} style={vars({ "--n": i })}>
                  <span>{time}</span>
                  <Icon />
                  <span className="mini-name">
                    <b>{who}</b>
                    {kind}
                  </span>
                  <span className="task-state">
                    <i className="chip" data-state="Due">
                      <Bell /> Due
                    </i>
                    <i className="chip" data-state="Done">
                      <Check /> Done
                    </i>
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- 3. Report grid: RFPs, LNRs and groups in turn ---------- */
const stages = ["Prospect", "Tentative", "Definite"] as const;
type Deal = [account: string, status: (typeof stages)[number], value: number];
const grids: { tab: string; title: string; deals: Deal[] }[] = [
  {
    tab: "RFP",
    title: "RFPs",
    deals: [
      ["Summit Engineering", "Definite", 83200],
      ["Harbor Medical", "Tentative", 56700],
      ["Atlas Freight", "Prospect", 98100],
      ["Northside College", "Definite", 38440],
      ["Bay Dental", "Tentative", 24600],
    ],
  },
  {
    tab: "LNR",
    title: "LNRs",
    deals: [
      ["Metro Law", "Definite", 64800],
      ["Oak Travel", "Tentative", 31500],
      ["Bay Dental", "Prospect", 22400],
      ["Harbor Medical", "Definite", 18900],
      ["Atlas Freight", "Prospect", 27600],
    ],
  },
  {
    tab: "Group",
    title: "Groups",
    deals: [
      ["State Youth Soccer", "Definite", 47250],
      ["Lake Weddings", "Tentative", 28900],
      ["Choir Festival", "Prospect", 36100],
      ["Class of 1987", "Definite", 19400],
      ["Veterans Reunion", "Tentative", 22700],
    ],
  },
];
const total = (deals: Deal[], stage: string) =>
  usd(deals.filter((deal) => deal[1] === stage).reduce((sum, deal) => sum + deal[2], 0));

export function GridPanel({ label }: { label: string }) {
  return (
    <Panel
      label={label}
      title={<Swap items={grids.map(({ title }) => title)} />}
      aside={
        <>
          <span className="pick">
            2027 <ChevronDown />
          </span>
          <Seg items={grids.map(({ tab }) => tab)} on="RFP" at={[0, 1, 2]} />
        </>
      }
    >
      <div className="grid-totals">
        {stages.map((stage) => (
          <span key={stage} data-stage={stage}>
            {stage}
            <b>
              <Swap items={grids.map(({ deals }) => total(deals, stage))} />
            </b>
          </span>
        ))}
      </div>
      <div className="grids">
        {grids.map(({ tab, deals }, step) => (
          <div key={tab} className="mini-rows" {...turn(step, grids.length)}>
            {deals.map(([account, status, value], i) => (
              <div key={account} className="rfp" style={vars({ "--n": i })}>
                <b>{account}</b>
                <i className="chip" data-stage={status}>
                  {status}
                </i>
                <b>{usd(value)}</b>
              </div>
            ))}
            <span className="rfp-more">{deals.length - 3} more</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- 4. Map to Success: the four parts of the plan in turn, then the export ---------- */
const goals: [goal: string, value: string, percent: number][] = [
  ["Room nights", "8,250", 75],
  ["Revenue", "$612K", 72],
  ["New accounts", "36", 60],
];
const market: [segment: string, percent: number][] = [
  ["Corporate", 46],
  ["Group", 28],
  ["Leisure", 18],
  ["Other", 8],
];
const targets = ["Atlas Freight", "Bay Dental", "Oak Travel"];
const compSet = [
  ["Our hotel", "$142"],
  ["Hotel A", "$151"],
  ["Hotel B", "$138"],
];

export function PlanPanel({ label }: { label: string }) {
  const at = (step: number) => turn(step, 5);
  return (
    <Panel
      label={label}
      title="Map to Success"
      aside={
        <>
          <span className="pick" {...at(4)}>
            <i>
              <FileDown />
              <Check />
            </i>
            PDF
          </span>
          <span className="pick">
            <FileDown /> Excel
          </span>
        </>
      }
    >
      <div className="plan-grid">
        <div {...at(0)}>
          <b>Goals</b>
          {goals.map(([goal, value, percent], i) => (
            <span key={goal} className="plan-goal" style={vars({ "--n": i })}>
              <span>
                {goal} <b>{value}</b>
              </span>
              <i className="bar" style={vars({ "--v0": percent / 100 })} />
            </span>
          ))}
        </div>
        <div {...at(1)}>
          <b>Market volume</b>
          <Stack shares={market.map(([, percent]) => percent)} />
          {market.map(([segment, percent], i) => (
            <span key={segment} className="legend" data-b={i} style={vars({ "--n": i })}>
              {segment} <b>{percent}%</b>
            </span>
          ))}
        </div>
        <div {...at(2)}>
          <b>Target accounts</b>
          {targets.map((account, i) => (
            <span key={account} className="tick" data-on={i < 2 || undefined}>
              <i>
                <Check />
              </i>
              {account}
            </span>
          ))}
        </div>
        <div {...at(3)}>
          <b>Comp set</b>
          {compSet.map(([hotel, rate], i) => (
            <span key={hotel} className="legend" style={vars({ "--n": i })}>
              {hotel} <b>{rate}</b>
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 5. Revenue: 90 days and 30 days, and who leads ---------- */
type Period = [closed: number, pipeline: number, rank: number];
const people: [name: string, short: string, days90: Period, days30: Period][] = [
  ["Maya Reed", "MR", [148300, 92000, 0], [46200, 38400, 1]],
  ["Daniel Kim", "DK", [121900, 110500, 1], [39100, 44600, 2]],
  ["Sofia Marsh", "SM", [96400, 74200, 2], [58700, 31900, 0]],
];
/** What a full bar stands for in each period. */
const full = [160000, 64000];
const time: [what: string, days90: number, days30: number][] = [
  ["Calls", 34, 42],
  ["Follow-ups", 28, 23],
  ["Site visits", 22, 13],
  ["Reports", 16, 22],
];

export function RevenuePanel({ label }: { label: string }) {
  return (
    <Panel
      label={label}
      title="Revenue"
      aside={<Seg items={["30 days", "90 days"]} on="90 days" at={[1, 0]} />}
    >
      <div className="sellers">
        <span className="keys">
          <span data-b={0}>Closed</span>
          <span data-b={2}>Pipeline</span>
        </span>
        <div className="race">
          <i className="lens" />
          {people.map(([name, short, long, brief]) => (
            <div key={name} className="seller" style={vars({ "--r0": long[2], "--r1": brief[2] })}>
              <i className="owner">{short}</i>
              <span>
                <b>{name}</b>{" "}
                <b>
                  <Swap items={[usd(long[0]), usd(brief[0])]} />
                </b>
              </span>
              {[0, 1].map((k) => (
                <i
                  key={k}
                  className="bar"
                  data-b={k * 2}
                  style={vars({ "--v0": long[k] / full[0], "--v1": brief[k] / full[1] })}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="time">
          <b>Where sales time goes</b>
          <Stack shares={time.map((t) => t[1])} then={time.map((t) => t[2])} />
          <span className="keys">
            {time.map(([what], i) => (
              <span key={what} data-b={i}>
                {what}
              </span>
            ))}
          </span>
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 6. Meetings and catering: the day passes, and the event that runs steps forward ---------- */
/** An event covers `from` to `to` on a day of 12 hours, 10 AM to 10 PM. */
const hours = ["10 AM", "1 PM", "4 PM", "7 PM"];
/** The part of the day that each step shows. The scene opens on the evening. */
const quarters = [3, 0, 1, 2];
const rooms: {
  room: string;
  events: [from: number, to: number, what: string, detail: string, tone: number, step?: number][];
}[] = [
  {
    room: "Ballroom",
    events: [
      [0, 5, "Sales rally", "120, lunch", 1],
      [6, 12, "Gala dinner", "220, plated", 0, 0],
    ],
  },
  {
    room: "Garden",
    events: [
      [2, 7, "Rehearsal", "45, buffet", 2, 2],
      [8, 12, "Drinks", "60, bar", 1],
    ],
  },
  {
    room: "Boardroom",
    events: [
      [0, 5, "Training", "12, coffee", 0, 1],
      [6, 10, "Board", "8, tea", 3],
    ],
  },
  { room: "Terrace", events: [[5, 11, "Reception", "50, bar", 2, 3]] },
];

export function RoomsPanel({ label }: { label: string }) {
  return (
    <Panel label={label} title="Friday, June 12" aside={<Seg items={["Day", "Week"]} on="Day" />}>
      <div className="rooms">
        <span className="rooms-hours">
          {hours.map((hour) => (
            <span key={hour}>{hour}</span>
          ))}
        </span>
        {rooms.map(({ room, events }) => (
          <div key={room}>
            <b>{room}</b>
            <span className="rooms-day">
              {events.map(([from, to, what, detail, tone, step]) => (
                <span
                  key={what}
                  data-b={tone}
                  {...(step === undefined ? {} : turn(step, quarters.length))}
                  style={vars({ "--from": from + 1, "--to": to + 1 })}
                >
                  <b>{what}</b>
                  <span>{detail}</span>
                </span>
              ))}
            </span>
          </div>
        ))}
        <i className="rooms-now">
          {quarters.map((quarter, step) => (
            <i key={quarter} {...turn(step, quarters.length)} style={vars({ "--q": quarter })} />
          ))}
        </i>
      </div>
    </Panel>
  );
}
