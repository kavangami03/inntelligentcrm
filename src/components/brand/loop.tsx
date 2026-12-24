"use client";

import { useEffect, useRef, type ComponentProps, type CSSProperties } from "react";
import "./loop.css";

/**
 * Plays a drawn scene step by step for as long as it is on screen, then starts again. The current
 * step is in `data-step` (0 to `steps` - 1). Every part with `data-at="<step>"` has `data-on` during
 * its step, and `data-turn` counts the steps until then: 0 is now, `steps` - 1 has just been. The
 * mouse or the keyboard focus on such a part shows its step and holds it. Only on real content: in a
 * drawing (`aria-hidden` or `role="img"`) the parts lie on top of each other or move away, and the
 * scene would flicker under the mouse.
 *
 * Marks for CSS:
 * - `data-wait`: still below the screen, the start state of the entrance.
 * - `data-live`: the scene has started. Without JavaScript or with reduced motion it never does, so
 *   everything outside `[data-live]` must look finished.
 *
 * `<StillButton>` stops all scenes of the page. The first picture is step `start`.
 */
export function Loop({
  steps,
  every = 3000,
  start = 0,
  style,
  children,
  ...props
}: { steps: number; every?: number; start?: number } & ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    let visible = false;
    let held = false;

    const show = (step: number) => {
      el.dataset.step = String(step);
      el.querySelectorAll<HTMLElement>("[data-at]").forEach((part) => {
        const turn = (Number(part.dataset.at) - step + steps) % steps;
        part.dataset.turn = String(turn);
        part.toggleAttribute("data-on", turn === 0);
      });
    };
    const next = () => {
      if (document.hidden || "still" in document.documentElement.dataset) return;
      show((Number(el.dataset.step) + 1) % steps);
    };
    const run = () => {
      clearInterval(timer);
      if (!visible || held || calm.matches) return;
      el.dataset.live = "";
      timer = setInterval(next, every);
    };
    const hold = ({ target }: Event) => {
      const part = (target as Element).closest<HTMLElement>("[data-at]");
      if (!part || part.closest('[aria-hidden="true"], [role="img"]')) return;
      held = true;
      clearInterval(timer);
      if (part.dataset.at !== el.dataset.step) show(Number(part.dataset.at));
    };
    const onOver = (e: PointerEvent) => e.pointerType === "mouse" && hold(e);
    const release = () => {
      held = false;
      run();
    };
    const onFocusOut = (e: FocusEvent) => !el.contains(e.relatedTarget as Node) && release();

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) delete el.dataset.wait;
        else if (!("live" in el.dataset) && entry.boundingClientRect.top > 0) el.dataset.wait = "";
        run();
      },
      { rootMargin: "-12% 0px -22% 0px" },
    );
    seen.observe(el);
    el.addEventListener("pointerover", onOver);
    el.addEventListener("pointerleave", release);
    el.addEventListener("focusin", hold);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      seen.disconnect();
      clearInterval(timer);
      el.removeEventListener("pointerover", onOver);
      el.removeEventListener("pointerleave", release);
      el.removeEventListener("focusin", hold);
      el.removeEventListener("focusout", onFocusOut);
      delete el.dataset.wait;
      delete el.dataset.live;
    };
  }, [steps, every]);

  return (
    <div
      ref={ref}
      data-step={start}
      style={{ "--every": `${every}ms`, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </div>
  );
}
