"use client";

import dynamic from "next/dynamic";

/**
 * Client-only entry point for the 3D cinematic scroll scene. The WebGL bundle
 * (`ScrollScene`) is dynamically imported with `ssr: false` so no Three.js runs
 * during SSR/first paint. Until it loads we show a plain ink backdrop — no flash
 * of unstyled content, no hydration mismatch. Rendered once near the top of
 * `app/page.tsx`; sits fixed behind all section content via `-z-10`.
 */
const ScrollScene = dynamic(
  () => import("./scroll-scene").then((mod) => mod.ScrollScene),
  {
    ssr: false,
    loading: () => <div className="fixed inset-0 -z-10 bg-ink" />,
  }
);

export function ScrollSceneLoader() {
  return <ScrollScene />;
}
