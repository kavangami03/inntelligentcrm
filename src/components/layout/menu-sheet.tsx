import type { ComponentType } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookA,
  Building2,
  CalendarCheck,
  ChartColumn,
  Check,
  CirclePlay,
  CircleQuestionMark,
  ConciergeBell,
  FileSpreadsheet,
  Funnel,
  Hotel,
  Lightbulb,
  ListChecks,
  Map as MapIcon,
  MessageSquareQuote,
  Newspaper,
  Phone,
  Play,
  Plug,
  Scale,
  Smartphone,
  Table2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { videos } from "@/config/articles";
import { site, type MenuColumn, type NavGroup } from "@/config/site";
import brightRoom from "@/assets/menu/bright-hotel-room.jpg";
import grandLobby from "@/assets/menu/grand-lobby.jpg";
import boutiqueLounge from "@/assets/menu/boutique-lounge.jpg";
import studio from "@/assets/menu/studio-with-kitchen.jpg";
import loungeMeeting from "@/assets/menu/lounge-meeting.jpg";
import callBetweenHotels from "@/assets/menu/call-between-hotels.jpg";
import tourStill from "@/assets/menu/full-tour-video.jpg";
import { MenuFeatures } from "./menu-features";
import { MenuRow } from "./menu-row";

const icons: Record<string, LucideIcon> = {
  "/features/lead-management": Funnel,
  "/features/accounts-contacts": Building2,
  "/features/sales-activities": CalendarCheck,
  "/features/rfp-lnr-group-tracking": Table2,
  "/features/meeting-catering": ConciergeBell,
  "/features/sales-reports": ChartColumn,
  "/features/hotel-marketing-plan": MapIcon,
  "/features/multi-property": Hotel,
  "/features/mobile-app": Smartphone,
  "/tutorials": CirclePlay,
  "/integrations": Plug,
  "/customers": MessageSquareQuote,
  "/about": Users,
  "/blog": Newspaper,
  "/resources/glossary": BookA,
  "/resources/templates": FileSpreadsheet,
  "/resources/hotel-sales-plan": ListChecks,
  "/resources/what-is-a-hotel-sales-crm": Lightbulb,
  "/resources/best-hotel-sales-crm": Scale,
  "/faq": CircleQuestionMark,
  "/contact": Phone,
};

const photos: Record<string, StaticImageData> = {
  "/hotel-types/select-service-hotels": brightRoom,
  "/hotel-types/full-service-hotels": grandLobby,
  "/hotel-types/independent-hotels": boutiqueLounge,
  "/hotel-types/extended-stay-hotels": studio,
  "/hotel-types/management-companies": loungeMeeting,
  "/hotel-types/regional-sales-teams": callBetweenHotels,
};

type Body = ComponentType<{ columns: MenuColumn[] }>;

/** Icons and notes by job, beside a live look at each module. */
const Features: Body = ({ columns }) => (
  <MenuFeatures
    columns={columns.map(({ title, links }) => ({
      title,
      rows: links.map((link) => ({
        href: link.href,
        row: <MenuRow link={link} icon={icons[link.href]} />,
      })),
    }))}
  />
);

/** One photo per kind of hotel. */
const HotelTypes: Body = ({ columns: [{ links }] }) => (
  <ul className="menu-hotels">
    {links.map(({ href, label, note }) => (
      <li key={href}>
        <Link href={href}>
          <span className="menu-photo">
            <Image
              src={photos[href]}
              alt=""
              fill
              sizes="(max-width: 1599px) 12rem, 17rem"
              quality={75}
              placeholder="blur"
            />
          </span>
          <span>
            <b>{label}</b>
            <small>{note}</small>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

const ourFacts = [
  "From $79 a month per hotel",
  "Unlimited users",
  "No long-term contract",
  "30-day free trial",
];

/** INNtelligent CRM on one side, the name to compare it with on the other. */
const Compare: Body = ({ columns: [{ links }] }) => (
  <div className="menu-compare">
    <div className="menu-us theme-brand">
      <p>{site.name}</p>
      <ul>
        {ourFacts.map((fact) => (
          <li key={fact}>
            <Check aria-hidden /> {fact}
          </li>
        ))}
      </ul>
      <Button href="/pricing" size="sm">
        See pricing
      </Button>
      <span aria-hidden className="menu-vs">
        vs
      </span>
    </div>
    <ul className="menu-names">
      {links.map(({ href, label, note }) => (
        <li key={href}>
          <Link href={href}>
            <span className="sr-only">{site.name} vs </span>
            <b>{label}</b>
            {note && <small>{note}</small>}
            <i>
              <ArrowRight aria-hidden />
            </i>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

/** Guides by purpose, and the product tour as a video. */
const Resources: Body = ({ columns }) => (
  <div className="menu-resources">
    {columns.map(({ title, links }) => (
      <div key={title} className="menu-column">
        <p>{title}</p>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <MenuRow link={link} icon={icons[link.href]} />
            </li>
          ))}
        </ul>
      </div>
    ))}
    <a href={videos.fullTour.href} className="menu-video">
      <span className="menu-photo">
        <Image
          src={tourStill}
          alt=""
          fill
          sizes="(max-width: 1599px) 21rem, 28rem"
          quality={75}
          placeholder="blur"
        />
        <i>
          <Play aria-hidden />
        </i>
      </span>
      <b>{videos.fullTour.label}</b>
      <small>{videos.fullTour.note}</small>
    </a>
  </div>
);

const bodies: Record<string, Body> = {
  "/features": Features,
  "/hotel-types": HotelTypes,
  "/compare": Compare,
  "/resources": Resources,
};

/** What one header menu shows on desktop: a layout made for its links, and a strip to the overview. */
export function MenuSheet({ group }: { group: NavGroup }) {
  const Main = bodies[group.href];
  return (
    <>
      <Main columns={group.columns!} />
      <div className="sheet-foot">
        <p>{group.blurb}</p>
        <Button href={group.href} variant="quiet" size="sm">
          {group.more!}
        </Button>
      </div>
    </>
  );
}

/** The same links as a list, for the phone and tablet menu. */
export function MenuList({ group }: { group: NavGroup }) {
  return (
    <>
      <ul className="menu-list">
        {group.columns!.flatMap(({ links }) =>
          links.map(({ href, label }) => {
            const Icon = icons[href];
            const photo = photos[href];
            return (
              <li key={href}>
                <Link href={href}>
                  {Icon && (
                    <span className="menu-icon">
                      <Icon aria-hidden />
                    </span>
                  )}
                  {photo && (
                    <Image src={photo} alt="" sizes="3.5rem" quality={75} placeholder="blur" />
                  )}
                  {!Icon && !photo && <span className="sr-only">{site.name} vs </span>}
                  {label}
                </Link>
              </li>
            );
          }),
        )}
      </ul>
      <Button href={group.href} variant="quiet" size="sm">
        {group.more!}
      </Button>
    </>
  );
}
