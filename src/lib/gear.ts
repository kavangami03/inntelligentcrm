/**
 * The gear from the INNtelligent logo, as geometry.
 *
 * It is the site's one recurring graphic: the favicon and the full stop of every headline. Proportions were measured from the logo
 * artwork (12 teeth, open ring, solid hub), so it is the brand's gear and not a stock icon.
 */
type GearOptions = {
  /** Centre and tooth-tip radius in viewBox units. */
  cx?: number;
  cy?: number;
  tip?: number;
  /** Rotation of the first tooth in degrees. The logo's large gear sits at 9°. */
  phase?: number;
  teeth?: number;
};

const round = (n: number) => Math.round(n * 100) / 100;

/** Closed outline of the toothed wheel. */
export function gearOutline({
  cx = 50,
  cy = 50,
  tip = 49,
  phase = 9,
  teeth = 12,
}: GearOptions = {}) {
  const root = tip * 0.835;
  const pitch = 360 / teeth;
  // Half-widths of a tooth at its tip and at its root, as a share of the pitch.
  const tipHalf = pitch * 0.2;
  const rootHalf = pitch * 0.3;
  const point = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${round(cx + r * Math.cos(a))} ${round(cy + r * Math.sin(a))}`;
  };

  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = phase + i * pitch;
    d += `${i ? "L" : "M"}${point(root, a - rootHalf)}L${point(tip, a - tipHalf)}`;
    d += `A${tip} ${tip} 0 0 1 ${point(tip, a + tipHalf)}L${point(root, a + rootHalf)}`;
    d += `A${round(root)} ${round(root)} 0 0 1 ${point(root, a + pitch - rootHalf)}`;
  }
  return `${d}Z`;
}

const circle = (cx: number, cy: number, r: number) =>
  `M${round(cx - r)} ${round(cy)}a${round(r)} ${round(r)} 0 1 0 ${round(r * 2)} 0a${round(r)} ${round(r)} 0 1 0 ${round(-r * 2)} 0Z`;

/** Large logo gear: toothed ring with a solid hub. Draw with fill-rule="evenodd". */
export function gearPath(options: GearOptions = {}) {
  const { cx = 50, cy = 50, tip = 49 } = options;
  return gearOutline(options) + circle(cx, cy, tip * 0.585) + circle(cx, cy, tip * 0.325);
}

/** Small logo gear: toothed ring, no hub. Draw with fill-rule="evenodd". */
export function gearRingPath(options: GearOptions = {}) {
  const { cx = 50, cy = 50, tip = 49 } = options;
  return gearOutline(options) + circle(cx, cy, tip * 0.62);
}
