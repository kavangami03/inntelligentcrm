import { Button } from "@/components/ui/button";
import { topBar } from "@/config/home-content";

/** One line above the header, on every page. It scrolls away; the header stays. */
export function TopBar() {
  return (
    <aside aria-label="News" className="top-bar">
      <p className="container-site">
        {topBar.text}{" "}
        <Button href={topBar.link.href} size="xs">
          {topBar.link.label}
        </Button>
      </p>
    </aside>
  );
}
