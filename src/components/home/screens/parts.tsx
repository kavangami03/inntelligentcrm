/**
 * Marks a part of a scene whose turn is step `at`. These are the attributes `<Loop>` sets while it
 * plays, so the first picture is already right before any script runs.
 */
export function turn(at: number, steps: number, now = 0) {
  const left = (at - now + steps) % steps;
  return { "data-at": at, "data-turn": left, "data-on": left === 0 || undefined };
}

/** A row of choices with one of them selected. In a scene, `at` is the step that selects each one. */
export function Seg({ items, on, at }: { items: string[]; on: string; at?: number[] }) {
  return (
    <span className="seg">
      {items.map((item, i) => (
        <span key={item} data-at={at?.[i]} data-on={item === on || undefined}>
          {item}
        </span>
      ))}
    </span>
  );
}

/** One place, a different value in each step of the scene. */
export function Swap({ items }: { items: string[] }) {
  return (
    <span className="swap">
      {items.map((item, i) => (
        <span key={item} {...turn(i, items.length)}>
          {item}
        </span>
      ))}
    </span>
  );
}
