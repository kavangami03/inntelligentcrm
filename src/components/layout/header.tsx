import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { MenuBar } from "./menu-bar";
import { MenuPanel } from "./menu-panel";
import { MenuList, MenuSheet } from "./menu-sheet";
import "./menu.css";

/** Sticky header: logo, menus, phone, login and the demo button. */
export function Header() {
  return (
    <header className="sticky top-0 z-50 h-header bg-canvas">
      <MenuBar
        logo={
          <Link
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center"
            aria-label={`${site.name} home`}
          >
            <Image
              src="/brand/logo.png"
              alt={site.name}
              width={323}
              height={74}
              sizes="200px"
              loading="eager"
              className="h-auto w-[12.5rem] max-bp1400:w-[11rem] max-bp768:w-[9.5rem] max-bp481:w-[8.5rem]"
            />
          </Link>
        }
        items={site.nav.map((group) => ({
          label: group.label,
          href: group.href,
          sheet: group.columns && <MenuSheet group={group} />,
        }))}
        actions={
          <div className="flex items-center gap-7 max-bp1400:gap-5 max-bp1200:gap-2">
            <a
              href={site.contact.phoneHref}
              className="inline-flex min-h-11 items-center text-small font-semibold whitespace-nowrap text-ink transition-colors hover:text-primary max-bp1500:hidden"
            >
              {site.contact.phone}
            </a>
            <div className="flex gap-2">
              <Button
                href={site.login.href}
                variant="outline"
                size="sm"
                icon={null}
                className="max-bp1200:hidden"
              >
                {site.login.label}
              </Button>
              <Button href={site.cta.href} size="sm" className="max-bp375:hidden">
                {site.cta.label}
              </Button>
            </div>
            <MenuPanel
              items={site.nav.map((group) => ({
                label: group.label,
                href: group.href,
                list: group.columns && <MenuList group={group} />,
              }))}
            />
          </div>
        }
      />
    </header>
  );
}
