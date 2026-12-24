import { TextLink } from "@/components/brand/text-link";
import { topBar } from "@/config/home-content";

/** One line above the header, on every page. It scrolls away; the header stays. */
export function TopBar() {
  return (
    <aside aria-label="News" className="top-bar">
      <p className="container-site">
        {topBar.text} <TextLink href={topBar.link.href}>{topBar.link.label}</TextLink>
      </p>
    </aside>
  );
}
