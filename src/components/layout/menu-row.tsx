import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { MenuLink } from "@/config/site";

/** One link of a menu: icon, name and a short note. */
export function MenuRow({ link, icon: Icon }: { link: MenuLink; icon: LucideIcon }) {
  return (
    <Link href={link.href} className="menu-row">
      <span className="menu-icon">
        <Icon aria-hidden />
      </span>
      <span>
        <b>{link.label}</b>
        {link.note && <small>{link.note}</small>}
      </span>
    </Link>
  );
}
