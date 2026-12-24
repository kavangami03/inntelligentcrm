"use client";

import type { ComponentProps, MouseEvent } from "react";
import { InView } from "@/components/brand/in-view";

/** The copying plays once when it scrolls into view. A click on the sample button plays it again. */
export function CopyDemo(props: ComponentProps<typeof InView>) {
  return <InView {...props} onClick={replay} />;
}

function replay({ target, currentTarget: demo }: MouseEvent<HTMLDivElement>) {
  if (!(target instanceof Element) || !target.closest(".account-go")) return;
  demo.dataset.wait = "";
  demo.getBoundingClientRect(); // take the start position before moving again
  delete demo.dataset.wait;
}
