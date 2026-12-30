"use client";

import { useSyncExternalStore } from "react";

export const motionOn = () => document.documentElement.dataset.motion === "on";

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributeFilter: ["data-motion"] });
  return () => observer.disconnect();
}

export function MotionToggle({ play, pause }: { play: string; pause: string }) {
  const on = useSyncExternalStore(subscribe, motionOn, () => true);
  function toggle() {
    const next = on ? "off" : "on";
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem("motion", next);
    } catch {
      // Private mode: the choice lasts until the page is closed.
    }
  }
  return <button type="button" className="motion" onClick={toggle}>{on ? pause : play}</button>;
}
