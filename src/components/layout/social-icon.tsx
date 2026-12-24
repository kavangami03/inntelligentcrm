import type { SocialName } from "@/config/site";

/** Brand marks: the icon set of this project has none. */
const marks: Record<SocialName, string> = {
  LinkedIn:
    "M7.2 20.4H3.6V9.1h3.6v11.3ZM5.4 7.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm15 12.8h-3.6v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6H9.3V9.1h3.4v1.5h.1c.5-.9 1.7-1.8 3.4-1.8 3.6 0 4.2 2.3 4.2 5.4v6.2Z",
  YouTube:
    "M22.5 7.1a2.7 2.7 0 0 0-1.9-1.9C18.9 4.7 12 4.7 12 4.7s-6.9 0-8.6.5a2.7 2.7 0 0 0-1.9 1.9C1 8.8 1 12.2 1 12.2s0 3.4.5 5.1a2.7 2.7 0 0 0 1.9 1.9c1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-5.1.5-5.1s0-3.4-.5-5.1ZM9.8 15.5V8.9l5.7 3.3-5.7 3.3Z",
  Facebook:
    "M14 13.5h2.5l1-4H14v-2c0-1 0-2 2-2h1.5V2.1c-.3 0-1.6-.1-2.9-.1C11.9 2 10 3.7 10 6.7v2.8H7v4h3V22h4v-8.5Z",
};

export function SocialIcon({ name }: { name: SocialName }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
      <path d={marks[name]} />
    </svg>
  );
}
