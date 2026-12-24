import type { ComponentType } from "react";
import { ArrowRight, Check, Copy, Mail, MapPin, Phone, Reply } from "lucide-react";
import {
  GridPanel,
  LeadsPanel,
  Panel,
  PlanPanel,
  RevenuePanel,
  RoomsPanel,
  TodayPanel,
} from "@/components/home/screens/panels";
import type { PagePath } from "@/config/pages";
import "./menu-screens.css";

/* Sample names, the same ones as in the other product close-ups. */
const contacts = [
  ["Priya Shah", "Office manager", "PS"],
  ["Tom Weller", "Project lead", "TW"],
  ["Ana Costa", "Travel desk", "AC"],
];

function AccountPanel() {
  return (
    <Panel
      label="Account"
      title="Summit Engineering"
      aside={
        <i className="chip" data-stage="Definite">
          Active
        </i>
      }
    >
      <div className="mini-rows">
        {contacts.map(([name, role, short]) => (
          <div key={name} className="contact">
            <i className="owner">{short}</i>
            <span className="mini-name">
              <b>{name}</b>
              {role}
            </span>
            <Phone />
            <Mail />
          </div>
        ))}
      </div>
      <p className="note">
        <b>Last note</b> Wants quiet floors. Rate review in June.
      </p>
    </Panel>
  );
}

function CopyPanel() {
  return (
    <Panel label="Copy an account" title="Copy account">
      <div className="mini-rows">
        <div data-on>
          <span className="mini-name">
            <b>Summit Engineering</b>
            Riverside Inn
          </span>
          <ArrowRight />
        </div>
        {["Lakeside Suites", "Palm Bay Inn"].map((hotel) => (
          <div key={hotel}>
            <span className="tick" data-on>
              <i>
                <Check />
              </i>
              <b>{hotel}</b>
            </span>
          </div>
        ))}
      </div>
      <p className="note">With 3 contacts and 12 notes</p>
      <span className="act">
        <Copy /> Copy to 2 hotels
      </span>
    </Panel>
  );
}

const day = [
  { at: "9:00", icon: Phone, who: "Harbor Medical", what: "Call" },
  { at: "11:00", icon: MapPin, who: "Summit Engineering", what: "Site visit" },
  { at: "2:00", icon: Reply, who: "Youth Soccer", what: "Follow-up" },
];

function PhonePanel() {
  return (
    <div className="phone">
      <Panel label="Phone app" title="Today">
        <div className="mini-rows">
          {day.map(({ at, icon: Icon, who, what }) => (
            <div key={who}>
              <Icon />
              <span className="mini-name">
                <b>{who}</b>
                {at}, {what}
              </span>
            </div>
          ))}
        </div>
        <span className="act">
          <Phone /> Log a call
        </span>
      </Panel>
    </div>
  );
}

const screens: [PagePath, ComponentType<{ label: string }>][] = [
  ["/features/lead-management", LeadsPanel],
  ["/features/accounts-contacts", AccountPanel],
  ["/features/sales-activities", TodayPanel],
  ["/features/rfp-lnr-group-tracking", GridPanel],
  ["/features/meeting-catering", RoomsPanel],
  ["/features/sales-reports", RevenuePanel],
  ["/features/hotel-marketing-plan", PlanPanel],
  ["/features/multi-property", CopyPanel],
  ["/features/mobile-app", PhonePanel],
];

/** What each module looks like, for the Features menu. Decorative: the links beside it say it all. */
export default function MenuScreens({ on }: { on: string }) {
  return screens.map(([path, Screen]) => (
    <div key={path} className="menu-screen" data-on={path === on || undefined}>
      <Screen label="" />
    </div>
  ));
}
