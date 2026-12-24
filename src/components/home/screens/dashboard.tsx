import {
  CalendarDays,
  ChartColumn,
  ChevronDown,
  ConciergeBell,
  Gauge,
  Hotel,
  Map as MapIcon,
  Plus,
  Table2,
  UserSearch,
  Users,
} from "lucide-react";
import { Gear } from "@/components/brand/gear";
import { Seg } from "./parts";
import "./dashboard.css";

/**
 * The dashboard, drawn in HTML so it stays sharp at any size. All names and figures are sample data.
 * It stands in for a real screenshot with demo data, which the client still has to supply.
 */
const sidebar = [
  Gauge,
  UserSearch,
  Users,
  CalendarDays,
  Table2,
  MapIcon,
  ChartColumn,
  ConciergeBell,
];

const totals = [
  ["1,248", "Total accounts"],
  ["36", "New accounts"],
  ["22", "New opportunities"],
  ["264", "Activities"],
];
/** Status, value and number of opportunities. */
const funnel = [
  ["Prospect", "$84,000", 12],
  ["Tentative", "$52,500", 7],
  ["Definite", "$38,200", 3],
];
const business = ["RFP", "LNR", "Group", "Meeting"];
/** Anticipated value per month in thousands, in the order of `business`. */
const months: [string, number[]][] = [
  ["Jan", [18, 10, 7, 5]],
  ["Feb", [20, 11, 9, 6]],
  ["Mar", [22, 12, 14, 7]],
  ["Apr", [24, 13, 18, 9]],
  ["May", [26, 14, 24, 10]],
  ["Jun", [27, 16, 31, 9]],
  ["Jul", [25, 17, 34, 6]],
  ["Aug", [26, 16, 28, 7]],
  ["Sep", [29, 15, 22, 11]],
  ["Oct", [31, 15, 19, 13]],
  ["Nov", [24, 13, 12, 12]],
  ["Dec", [19, 11, 10, 10]],
];
const tallest = Math.max(...months.map(([, v]) => v.reduce((a, b) => a + b)));

export function DashboardScreen({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="screen">
      <div className="shell">
        <div className="shell-side">
          <Gear className="size-[1.9em] text-accent-500" />
          {sidebar.map((Icon, i) => (
            <span key={i} data-on={i === 0 || undefined}>
              <Icon />
            </span>
          ))}
        </div>
        <div className="shell-main">
          <div className="shell-top">
            <span className="shell-hotel">
              <Hotel /> Riverside Inn <ChevronDown />
            </span>
            <span className="shell-quick">
              <Plus /> Quick Add
            </span>
          </div>
          <div className="shell-head">
            <b>Dashboard</b>
            <Seg items={["7 days", "30 days", "Year"]} on="30 days" />
          </div>
          <div className="dash">
            <div className="dash-totals">
              {totals.map(([n, what]) => (
                <span key={what}>
                  <b>{n}</b>
                  {what}
                </span>
              ))}
            </div>
            <div className="panel">
              <b>Opportunity sales funnel</b>
              <div className="dash-funnel">
                {funnel.map(([stage, value]) => (
                  <span key={stage}>
                    {stage} <b>{value}</b>
                  </span>
                ))}
              </div>
              <div className="dash-counts">
                {funnel.map(([stage, , count]) => (
                  <span key={stage}>
                    {stage} <b>{count}</b>
                  </span>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="panel-head">
                <b>Anticipated value by month</b>
                <span className="key">
                  {business.map((b, i) => (
                    <span key={b} data-b={i}>
                      {b}
                    </span>
                  ))}
                </span>
              </div>
              <div className="dash-bars">
                {months.map(([month, values]) => (
                  <span key={month}>
                    <span className="dash-stack">
                      {values.map((v, i) => (
                        <i key={i} data-b={i} style={{ height: `${(v / tallest) * 100}%` }} />
                      ))}
                    </span>
                    {month}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
