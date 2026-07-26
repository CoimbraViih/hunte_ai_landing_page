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
 *
 * `motionKey` is a ONE-TIME latch, not a live mirror of the OS preference: it
 * flips exactly once, from `"unresolved"` to `"resolved"`, the moment the
 * media query is first read in the layout effect below (this is what fixes
 * the SSR/hydration race — including the common case of the page loading
 * with `prefers-reduced-motion: reduce` already set). After that first flip
 * it never changes again, even if the OS preference is toggled later while
 * the page is open — `prefersReducedMotion` itself still updates live via the
 * `change` listener, but callers keying on `motionKey` will NOT be
 * force-remounted by later toggles. This is deliberate: a later toggle while
 * a `whileInView`/`once: true` section is already on screen must not replay
 * its entrance transition (see `components/sections/*.tsx`'s `whileInView`
 * usages), whereas `animate="visible"` above-the-fold content (see
 * `hero.tsx`) only ever needed the remount for the initial resolve anyway.
 */
type ResolvedState = {
  prefersReducedMotion: boolean;
  hasResolved: boolean;
};

const UNRESOLVED: ResolvedState = { prefersReducedMotion: false, hasResolved: false };

export function usePrefersReducedMotion() {
  const [state, setState] = useState<ResolvedState>(UNRESOLVED);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Single setState call per invocation (both the synchronous first call
    // below and every later 'change' event share this one path) — keeps this
    // effect to the "subscribe to an external system, setState from its
    // callback" shape react-hooks/set-state-in-effect expects, rather than
    // issuing two separate setState calls directly in the effect body.
    function handleChange() {
      setState({ prefersReducedMotion: media.matches, hasResolved: true });
    }

    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const motionKey = state.hasResolved ? "resolved" : "unresolved";

  return { prefersReducedMotion: state.prefersReducedMotion, motionKey };
}
