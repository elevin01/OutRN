"use client";

import { lazy, Suspense, useSyncExternalStore } from "react";
import { motionQuery } from "./motion-queries";

// GSAP and everything it drives live in one chunk, fetched after the page is
// interactive and only for visitors who have not asked for less motion.
const PageMotion = lazy(() => import("./page-motion"));

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const matches = () => window.matchMedia(motionQuery).matches;
const never = () => false;

export default function MotionGate() {
  const on = useSyncExternalStore(subscribe, matches, never);
  return on ? <Suspense fallback={null}><PageMotion /></Suspense> : null;
}
