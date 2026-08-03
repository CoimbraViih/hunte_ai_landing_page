// Shared timing so the Hero camera dolly-in (scroll-scene.tsx) and the
// headline reveal (hero.tsx) stay frame-synced without an event bus.
export const HERO_INTRO_DURATION_S = 2.2;
export const HERO_INTRO_EASE = "power3.out";

// The headline clip-path reveal and its scanline sweep finish at 70% of the
// full intro duration — slightly ahead of the camera dolly settling, so the
// text is legible while the camera is still gently arriving.
export const HERO_HEADLINE_REVEAL_S = HERO_INTRO_DURATION_S * 0.7;
