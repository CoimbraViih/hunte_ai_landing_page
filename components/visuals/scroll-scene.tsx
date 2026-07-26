"use client";

import { useRef, useState, type ReactElement } from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree, invalidate } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HERO_INTRO_DURATION_S, HERO_INTRO_EASE } from "@/lib/motion-constants";
import heroDepth from "@/public/images/hero-depth.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TAU = Math.PI * 2;

/**
 * The seven narrative scene states, in scroll order. Each is keyed to the
 * `id` of the section it belongs to; `ScrollScene` creates one ScrollTrigger
 * per section that morphs the particle system from the previous state into
 * this one as that section scrolls through the viewport.
 *
 * `camera` is [x, y, z]. `opacity` is the resting material opacity. The mobile
 * path forces a fixed camera z (no push-in) — see `buildCameras`.
 */
type SceneState = {
  id: string;
  opacity: number;
  camera: [number, number, number];
};

const SCENE_STATES: SceneState[] = [
  { id: "hero", opacity: 0.78, camera: [0, 0, 6] }, // coalesced crosshair
  { id: "problema", opacity: 0.55, camera: [0.5, 0.25, 6.2] }, // fracture/scatter
  { id: "servicos", opacity: 0.72, camera: [0, 0, 5.2] }, // 3 clusters, push in
  { id: "como-funciona", opacity: 0.78, camera: [0, 0, 5.6] }, // pipeline
  { id: "resultados", opacity: 0.88, camera: [0, 0, 5.4] }, // steady orbit
  { id: "faq", opacity: 0.22, camera: [0, 0, 6.6] }, // recede
  { id: "contato", opacity: 0.92, camera: [0, 0, 7.6] }, // resolve, pull back
];

const LAST = SCENE_STATES.length - 1;

// --- per-particle seed -----------------------------------------------------

type Seed = {
  r1: number;
  r2: number;
  r3: number;
  r4: number;
  r5: number;
  angle: number;
  group: number;
};

function makeSeeds(count: number): Seed[] {
  const seeds: Seed[] = [];
  for (let i = 0; i < count; i++) {
    seeds.push({
      r1: Math.random(),
      r2: Math.random(),
      r3: Math.random(),
      r4: Math.random(),
      r5: Math.random(),
      angle: Math.random() * TAU,
      group: i % 3,
    });
  }
  return seeds;
}

// --- state geometry generators ---------------------------------------------
// Each writes count*3 positions into `out`, deterministic given the seeds.

function crosshair(seeds: Seed[], out: Float32Array, scale: number, thickness: number, ringR: number) {
  for (let i = 0; i < seeds.length; i++) {
    const p = seeds[i];
    let x: number, y: number, z: number;
    if (p.r1 < 0.32) {
      // ring
      x = Math.cos(p.angle) * ringR;
      y = Math.sin(p.angle) * ringR;
      z = (p.r2 - 0.5) * 0.35;
    } else {
      const along = (p.r3 - 0.5) * 2 * scale;
      if (p.r4 < 0.5) {
        x = along;
        y = (p.r5 - 0.5) * thickness;
      } else {
        x = (p.r5 - 0.5) * thickness;
        y = along;
      }
      z = (p.r2 - 0.5) * 0.3;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
}

function scatter(seeds: Seed[], out: Float32Array) {
  for (let i = 0; i < seeds.length; i++) {
    const p = seeds[i];
    const theta = p.angle;
    const phi = Math.acos(2 * p.r1 - 1);
    const rad = 4.5 + p.r2 * 4;
    out[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    out[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta);
    out[i * 3 + 2] = rad * Math.cos(phi) - 1;
  }
}

function clusters(seeds: Seed[], out: Float32Array) {
  for (let i = 0; i < seeds.length; i++) {
    const p = seeds[i];
    const ca = (p.group * TAU) / 3 + Math.PI / 2;
    const cx = Math.cos(ca) * 2.9;
    const cy = Math.sin(ca) * 2.9;
    const lr = 0.5 + p.r2 * 0.75;
    out[i * 3] = cx + Math.cos(p.angle) * lr;
    out[i * 3 + 1] = cy + Math.sin(p.angle) * lr;
    out[i * 3 + 2] = (p.r3 - 0.5) * 1.1;
  }
}

function pipeline(seeds: Seed[], out: Float32Array) {
  for (let i = 0; i < seeds.length; i++) {
    const p = seeds[i];
    const t = p.r3;
    const tube = 0.28;
    out[i * 3] = -4.2 + t * 8.4;
    out[i * 3 + 1] = (p.r4 - 0.5) * tube * 2 + Math.sin(t * Math.PI) * 0.25;
    out[i * 3 + 2] = (p.r5 - 0.5) * tube * 2;
  }
}

function orbit(seeds: Seed[], out: Float32Array) {
  const R = 2.6;
  const tube = 0.4;
  for (let i = 0; i < seeds.length; i++) {
    const p = seeds[i];
    const a = p.angle;
    const b = p.r2 * TAU;
    out[i * 3] = (R + tube * Math.cos(b)) * Math.cos(a);
    out[i * 3 + 1] = (R + tube * Math.cos(b)) * Math.sin(a);
    out[i * 3 + 2] = tube * Math.sin(b);
  }
}

function recede(seeds: Seed[], out: Float32Array) {
  for (let i = 0; i < seeds.length; i++) {
    const p = seeds[i];
    out[i * 3] = (p.r1 - 0.5) * 15;
    out[i * 3 + 1] = (p.r2 - 0.5) * 9;
    out[i * 3 + 2] = -5 - p.r3 * 4;
  }
}

function buildTargets(seeds: Seed[]): Float32Array[] {
  const count = seeds.length;
  const mk = () => new Float32Array(count * 3);
  const t0 = mk();
  crosshair(seeds, t0, 2.6, 0.2, 2.9);
  const t1 = mk();
  scatter(seeds, t1);
  const t2 = mk();
  clusters(seeds, t2);
  const t3 = mk();
  pipeline(seeds, t3);
  const t4 = mk();
  orbit(seeds, t4);
  const t5 = mk();
  recede(seeds, t5);
  const t6 = mk();
  crosshair(seeds, t6, 3.1, 0.13, 3.3); // resolved, cleaner/larger
  return [t0, t1, t2, t3, t4, t5, t6];
}

function buildCameras(isMobile: boolean): [number, number, number][] {
  return SCENE_STATES.map((s) =>
    isMobile ? ([0, 0, 6.6] as [number, number, number]) : s.camera
  );
}

function smoothstep(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

// ---------------------------------------------------------------------------

const SIGNAL = new THREE.Color("#2EE6A0");

type SceneData = {
  count: number;
  targets: Float32Array[];
  positions: Float32Array;
  colors: Float32Array;
  cameras: [number, number, number][];
  opacities: number[];
};

function ParticleSystem({
  prefersReducedMotion,
  isMobile,
}: {
  prefersReducedMotion: boolean;
  isMobile: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  // Needed outside useFrame (which is skipped entirely once reduced motion is
  // on) so the reduced-motion branch of useGSAP below can reset the camera
  // pose synchronously, the same way it resets particle positions/colors.
  const { camera } = useThree();

  // `scene` holds Float32Array buffers (`positions`, `colors`) that are mutated
  // in-place, 60 times/sec, inside `useFrame` below — this deliberately avoids
  // triggering a React re-render on every animation frame. Because the value
  // is meant to be mutated directly rather than replaced via a setter, it
  // belongs in a ref (the semantically-correct container for mutable data that
  // doesn't drive rendering), not `useState`. The lazy-ref-init idiom below
  // gives the same "build exactly once" guarantee `useState`'s lazy
  // initializer provided, without inviting direct mutation of state.
  const sceneRef = useRef<SceneData | null>(null);
  if (sceneRef.current === null) {
    sceneRef.current = (() => {
      const count = isMobile ? 500 : 1000;
      const seeds = makeSeeds(count);
      const targets = buildTargets(seeds);
      const positions = new Float32Array(targets[0]); // start at resting hero frame
      const colors = new Float32Array(count * 3);
      writeColors(positions, colors, count); // initial resting-frame depth cue
      return {
        count,
        targets,
        positions,
        colors,
        cameras: buildCameras(isMobile),
        opacities: SCENE_STATES.map((s) => s.opacity),
      };
    })();
  }
  const scene = sceneRef.current;

  // Scroll-driven playhead: 0 = hero .. 6 = contato. GSAP tweens this; useFrame
  // reads it. Kept in a ref so GSAP and the render loop share one value without
  // triggering React re-renders.
  const progress = useRef({ value: 0 });
  const spin = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  // One-time hero camera dolly-in: 1 = fully "zoomed out" intro start, decays
  // to 0 (settled into the normal hero camera position) over
  // HERO_INTRO_DURATION_S. Independent of scroll/progress — see useFrame below.
  const introOffset = useRef({ value: 1 });
  // Scroll-driven z-component, damped separately from `introOffset` so only
  // ONE smoothing pass applies to each contribution (see useFrame below) —
  // `introOffset` already decays via its own GSAP-eased tween, so combining
  // it into the same per-frame `damp` lerp as the scroll target stacked two
  // easing curves and produced a softer, less "punchy" dolly than intended.
  // Initialized to the resting hero camera z, same source of truth the
  // reduced-motion branch below uses (`scene.cameras[0]`).
  const scrollZ = useRef<number | null>(null);
  if (scrollZ.current === null) {
    // Computed directly from `buildCameras`, not read off `scene`/`sceneRef`:
    // reading one ref's aliased value while lazily initializing a second ref
    // is exactly the "ref access during render" shape react-hooks/refs flags,
    // even though this file's own sceneRef init is a recognized safe pattern.
    // `buildCameras` is pure and cheap, so recomputing it here (same resting
    // hero camera z that `scene.cameras[0]` holds) sidesteps that without any
    // behavior change.
    scrollZ.current = buildCameras(isMobile)[0][2];
  }

  useGSAP(() => {
    if (prefersReducedMotion) {
      // No ScrollTrigger at all — but also pin the playhead to the hero
      // resting frame once, here, at setup. Without this, any scroll that
      // happened before `usePrefersReducedMotion()` resolved to `true` (a
      // narrow timing race on mount) would leave `progress.current.value`
      // wherever it last landed, and the static resting frame in `useFrame`
      // above would render mid-morph instead of the intended hero pose.
      progress.current.value = 0;
      // Camera dolly-in intro also has to be pinned to its settled end state
      // synchronously — reduced motion must show the camera already at rest,
      // no dolly, no exceptions.
      introOffset.current.value = 0;

      // Recompute positions/colors synchronously so a mid-scroll toggle
      // (progress.current.value was non-zero a moment ago) doesn't leave the
      // particle field frozen mid-morph: useFrame's early-return above means
      // this is the only place the buffers get resynced to state 0 once
      // reduced motion is on. `frameloop` also flips to "demand" the same
      // tick, so an explicit `invalidate()` is required to guarantee the
      // reset actually paints instead of waiting indefinitely for a frame
      // that scroll/pointer events would otherwise have triggered.
      computeParticleFrame(scene, 0);
      const geom = pointsRef.current?.geometry;
      if (geom) {
        (geom.attributes.position as THREE.BufferAttribute).needsUpdate = true;
        (geom.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      }
      if (materialRef.current) {
        materialRef.current.opacity = scene.opacities[0];
      }
      // Camera also needs an explicit reset here: its lerp/damp toward the
      // scroll-driven target lives inside useFrame, which is the block that
      // just got skipped for good (early-return above). Without this, a
      // mid-scroll toggle leaves the camera wherever it had drifted to (e.g.
      // pulled in for "problema"/"contato") instead of the hero resting pose.
      camera.position.set(...scene.cameras[0]);
      camera.lookAt(0, 0, 0);
      // Also reset the separately-damped scroll-z ref (see its declaration
      // above) so a mid-scroll reduced-motion toggle doesn't leave it stale
      // — without this, `scrollZ` could still hold a pulled-in/pulled-back
      // value from wherever scroll had drifted the camera to.
      scrollZ.current = scene.cameras[0][2]; // guaranteed non-null: lazy-init above always runs first
      invalidate();
      return;
    }

    // Desktop mouse parallax (hero only; fades out as we leave the hero state).
    let onPointer: ((e: PointerEvent) => void) | undefined;
    if (window.matchMedia("(pointer: fine)").matches) {
      onPointer = (e: PointerEvent) => {
        pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer);
    }

    // One-time hero camera dolly-in: plays once on mount, independent of
    // scroll position — a plain tween, not a ScrollTrigger, so it always runs
    // once per page load regardless of where the user has scrolled to.
    gsap.to(introOffset.current, {
      value: 0,
      duration: HERO_INTRO_DURATION_S,
      ease: HERO_INTRO_EASE,
    });

    // One ScrollTrigger per section, scoped to that section's scroll range.
    // Each scrubs `progress.value` from the previous state index toward this
    // section's index — a continuous morph handed off cleanly section to
    // section. Missing sections (not yet built by later tasks) are skipped.
    const triggers = SCENE_STATES.map((state, index) => {
      if (!document.querySelector(`#${state.id}`)) return null;
      return gsap.fromTo(
        progress.current,
        { value: Math.max(0, index - 1) },
        {
          value: index,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: `#${state.id}`,
            start: index === 0 ? "top top" : "top bottom",
            end: index === 0 ? "bottom top" : "top center",
            scrub: true,
          },
        },
      );
    });

    ScrollTrigger.refresh();

    return () => {
      if (onPointer) window.removeEventListener("pointermove", onPointer);
      triggers.forEach((t) => t?.scrollTrigger?.kill());
    };
  }, { dependencies: [prefersReducedMotion, camera] });

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    if (prefersReducedMotion) {
      // Static composed frame: positions already sit at the hero resting state,
      // camera stays where the Canvas placed it. Nothing to update.
      return;
    }

    const m = Math.min(LAST, Math.max(0, progress.current.value));
    const { i0, i1, f } = computeParticleFrame(scene, m);

    const geom = points.geometry;
    (geom.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (geom.attributes.color as THREE.BufferAttribute).needsUpdate = true;

    // Opacity blend.
    if (materialRef.current) {
      const o0 = scene.opacities[i0];
      const o1 = scene.opacities[i1];
      materialRef.current.opacity = o0 + (o1 - o0) * f;
    }

    // Idle life: gentle base drift, faster spin as the orbit state (4) leads.
    const orbitWeight = Math.max(0, 1 - Math.abs(m - 4));
    spin.current += delta * (0.03 + orbitWeight * 0.18);
    const heroWeight = Math.max(0, 1 - m);
    points.rotation.y = spin.current + pointer.current.x * 0.16 * heroWeight;
    points.rotation.x = pointer.current.y * 0.1 * heroWeight;

    // Camera: interpolate toward the blended per-state target, then damp for a
    // weighty feel (skipped implicitly on mobile — buildCameras returns a fixed
    // z for every state, so there is no push-in to damp toward).
    const c0 = scene.cameras[i0];
    const c1 = scene.cameras[i1];
    const tx = c0[0] + (c1[0] - c0[0]) * f;
    const ty = c0[1] + (c1[1] - c0[1]) * f;
    const tz = c0[2] + (c1[2] - c0[2]) * f;
    const damp = 1 - Math.pow(0.001, delta); // frame-rate independent
    const introZ = introOffset.current.value * 2.4; // starts 2.4 units further back, decays to 0
    // `introZ` already decays smoothly via its own GSAP-eased tween
    // (HERO_INTRO_EASE) — damping the combined (tz + introZ) target again
    // here would stack a second exponential smoothing pass on top of that
    // easing, compounding into a softer, less "punchy" dolly than intended.
    // So only the scroll-driven z target gets damped; the intro's
    // contribution is added on afterward, undamped, since it's already eased.
    // Non-null: the lazy-init block above guarantees scrollZ.current is set
    // before this frame callback can ever run.
    scrollZ.current = scrollZ.current! + (tz - scrollZ.current!) * damp;
    state.camera.position.x += (tx - state.camera.position.x) * damp;
    state.camera.position.y += (ty - state.camera.position.y) * damp;
    state.camera.position.z = scrollZ.current! + introZ;
    state.camera.lookAt(0, 0, 0);
  });

  // The geometry/material attributes below are attached imperatively via ref
  // callbacks (run on mount/commit, not during render) rather than read
  // directly off `scene` in JSX — `scene` aliases a ref's `.current`, and
  // reading ref values while rendering is what `react-hooks/refs` flags.
  // `useFrame` above still mutates these same typed-array buffers in place;
  // the attributes just need to be attached once, referencing the same
  // Float32Array instances, so the in-place mutation keeps working.
  return (
    <points ref={pointsRef}>
      <bufferGeometry
        ref={(geom) => {
          if (!geom || geom.getAttribute("position")) return;
          const data = sceneRef.current;
          if (!data) return;
          geom.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
          geom.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));
        }}
      />
      <pointsMaterial
        ref={(mat) => {
          materialRef.current = mat;
          if (mat && sceneRef.current) mat.opacity = sceneRef.current.opacities[0];
        }}
        vertexColors
        size={0.025}
        sizeAttenuation
        transparent
        depthWrite={false}
      />
    </points>
  );
}

// Blends `scene.targets[i0]`/`scene.targets[i1]` into `scene.positions` for a
// given playhead value `m` and refreshes `scene.colors` to match, writing
// in-place into the shared buffers. Shared between the per-frame animation
// loop (`useFrame`, mid-morph) and the reduced-motion setup effect (called
// once with `m = 0` to render the exact resting frame, no blend needed).
// Returns the resolved indices/blend factor so callers needing opacity/camera
// interpolation (the animated path) can reuse them without recomputing.
function computeParticleFrame(scene: SceneData, m: number) {
  const clamped = Math.min(LAST, Math.max(0, m));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(i0 + 1, LAST);
  const f = smoothstep(clamped - i0); // weighty, no-bounce blend

  const a = scene.targets[i0];
  const b = scene.targets[i1];
  const pos = scene.positions;
  for (let k = 0; k < pos.length; k++) {
    pos[k] = a[k] + (b[k] - a[k]) * f;
  }
  writeColors(pos, scene.colors, scene.count);

  return { i0, i1, f };
}

// Depth cue: points closer to the camera (larger z) get a brighter signal-green.
// Carried forward from particle-field.tsx, but recomputed live from the current
// morphed z so the depth read stays correct as particles move.
function writeColors(positions: Float32Array, colors: Float32Array, count: number) {
  for (let i = 0; i < count; i++) {
    const z = positions[i * 3 + 2];
    const depthT = Math.min(1, Math.max(0, (z + 5) / 10)); // 0 far .. 1 near
    const brightness = 0.45 + depthT * 0.55;
    colors[i * 3] = SIGNAL.r * brightness;
    colors[i * 3 + 1] = SIGNAL.g * brightness;
    colors[i * 3 + 2] = SIGNAL.b * brightness;
  }
}

export function ScrollScene() {
  const { prefersReducedMotion } = usePrefersReducedMotion();

  // One-time, non-deterministic build lives in a lazy useState initializer
  // (NOT useMemo): useMemo's factory is assumed pure and may be re-invoked or
  // discarded (Strict Mode double-render / React Compiler). Computed once
  // here (rather than duplicated inside ParticleSystem) so ParticleSystem and
  // the EffectComposer block below — siblings inside the same <Canvas> —
  // agree on the same mobile read without checking matchMedia twice.
  const [isMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px)").matches
  );

  return (
    <div className="fixed inset-0 -z-10 bg-ink" aria-hidden>
      {/*
        Decorative only — alt="" + aria-hidden directly on the element
        (not relying solely on this ancestor's aria-hidden). Content intent,
        preserved here rather than exposed as alt text: textura abstrata de
        circuitos e linhas de sinal em verde sobre fundo escuro, com
        aglomerados de brilho difuso.
      */}
      <Image
        src={heroDepth}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        priority={false}
        fetchPriority="low"
        className="object-cover opacity-20 mix-blend-screen"
      />
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        frameloop={prefersReducedMotion ? "demand" : "always"}
      >
        <ParticleSystem prefersReducedMotion={prefersReducedMotion} isMobile={isMobile} />
        <EffectComposer enableNormalPass={false} multisampling={isMobile ? 0 : 8}>
          {
            // EffectComposer's children prop is typed to require actual
            // ReactElement(s), so the desktop-only effect can't be a plain
            // `{cond && <X/>}` short-circuit. Previously this used a ternary
            // falling back to an empty `<></>` fragment — an untested
            // assumption about whether the library's child-walker treats a
            // fragment as a no-op `Effect`. An array + `filter(Boolean)` is
            // unambiguous: the false branch is dropped entirely rather than
            // passed through as an element.
            [
              <Bloom
                key="bloom"
                intensity={isMobile ? 0.4 : 1.1}
                luminanceThreshold={0.15}
                luminanceSmoothing={0.3}
                mipmapBlur
              />,
              <Vignette key="vignette" eskil={false} offset={0.25} darkness={0.65} />,
              !isMobile && (
                <ChromaticAberration key="ca" offset={[0.0012, 0.0012]} radialModulation={false} />
              ),
              // `.filter(Boolean)` alone doesn't narrow `false` out of the
              // array's type for TypeScript — an explicit type predicate is
              // needed so the result satisfies EffectComposer's children type.
            ].filter((el): el is ReactElement => Boolean(el))
          }
        </EffectComposer>
      </Canvas>
    </div>
  );
}
