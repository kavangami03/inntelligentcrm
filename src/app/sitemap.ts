import type { MetadataRoute } from "next";
import { pagePaths, pages } from "@/config/pages";
import { pageUrl } from "@/config/site";

/** Every finished page. Drafts join as soon as `draft: true` is removed in `config/pages.ts`. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths
    .filter((path) => !pages[path].draft)
    .map((path) => ({
      url: pageUrl(path),
      changeFrequency: "monthly",
      priority: path === "/" ? 1 : 0.7,
    }));
}
