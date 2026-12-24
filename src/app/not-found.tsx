import type { Metadata } from "next";
import { PageHero } from "@/components/sections/inner-page";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      title="This page has moved or no longer exists"
      description="Use the menu above, or go back to the home page."
      cta={{ label: "Back to home", href: "/" }}
    />
  );
}
