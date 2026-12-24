"use client";

import { Pause, Play } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import "./loop.css";

const root = () => document.documentElement;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Stops all scenes of <Loop>, and starts them again. The mark on <html> stays while you browse. */
export function StillButton() {
  const still = useSyncExternalStore(
    subscribe,
    () => "still" in root().dataset,
    () => false,
  );
  const toggle = () => {
    root().toggleAttribute("data-still", !still);
    listeners.forEach((listener) => listener());
  };
  return (
    <Button
      variant="outline"
      size="sm"
      icon={still ? Play : Pause}
      className="still-button"
      onClick={toggle}
    >
      {still ? "Play animations" : "Pause animations"}
    </Button>
  );
}
