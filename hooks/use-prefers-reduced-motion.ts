"use client";

import { useLayoutEffect, useState } from "react";

/**
 * Framer Motion only evaluates a `motion` element's `initial` prop at first
 * mount. Reading `prefers-reduced-motion` via useState+useLayoutEffect alone
 * is not enough: the state flip lands on a second render, too late for
 * Framer Motion to retroactively apply it. Callers must spread `motionKey`
 * onto the outermost animated element's `key` prop to force a clean remount
 * the instant the media query is known (still pre-paint), so `initial` is
 * evaluated fresh with the correct value.
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handleChange() {
      setPrefersReducedMotion(media.matches);
    }

    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const motionKey = prefersReducedMotion ? "reduced-motion" : "motion";

  return { prefersReducedMotion, motionKey };
}
