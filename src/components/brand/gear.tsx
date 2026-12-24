import { gearOutline, gearPath, gearRingPath } from "@/lib/gear";
import { cn } from "@/lib/utils";

const HOLE = "M36 50a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z";

/** Defines the gear once per page; every <Gear> is a light reference to it. */
export function GearSymbols() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <symbol id="gear" viewBox="0 0 100 100">
        <path fillRule="evenodd" d={gearPath()} />
      </symbol>
      <symbol id="gear-ring" viewBox="0 0 100 100">
        <path fillRule="evenodd" d={gearRingPath({ phase: 16 })} />
      </symbol>
      {/* Eight bolder teeth: the same gear, readable below 16px */}
      <symbol id="gear-dot" viewBox="0 0 100 100">
        <path fillRule="evenodd" d={gearOutline({ teeth: 8, phase: 0 }) + HOLE} />
      </symbol>
    </svg>
  );
}

/** The gear from the INNtelligent logo. Colour follows `currentColor`, size follows the class. */
export function Gear({
  variant = "hub",
  className,
}: {
  variant?: "hub" | "ring" | "dot";
  className?: string;
}) {
  const id = variant === "hub" ? "gear" : `gear-${variant}`;
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 100 100"
      className={cn("block fill-current", className)}
    >
      <use href={`#${id}`} />
    </svg>
  );
}
