"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import TrainInterior from "./TrainInterior";
import TunnelEnvironment from "./TunnelEnvironment";
import TunnelLights from "./TunnelLights";
import PostProcessingEffects from "./PostProcessingEffects";
import LEDTicker from "./LEDTicker";
import PosterFrame from "./PosterFrame";
import DustParticles from "./DustParticles";

/**
 * Animated point light that simulates tunnel light spill
 * through the windows onto the interior. Oscillates along Z.
 */
/**
 * Simulates tunnel light spill through windows. A bright orange light
 * sweeps along the car interior matching the tunnel light spacing/speed.
 * Tunnel lights are spaced 20 units apart scrolling at 36 units/sec,
 * so one passes every ~0.55 seconds.
 */
function TunnelLightSpill() {
  const rightLightRef = useRef<THREE.SpotLight>(null);
  const rightTargetRef = useRef<THREE.Object3D>(null);
  const leftLightRef = useRef<THREE.SpotLight>(null);
  const leftTargetRef = useRef<THREE.Object3D>(null);

  // Wire spotlight targets after mount — a `target={ref.current}` prop is null
  // on first render and never re-evaluates, leaving the lights aimed at origin.
  useEffect(() => {
    if (rightLightRef.current && rightTargetRef.current)
      rightLightRef.current.target = rightTargetRef.current;
    if (leftLightRef.current && leftTargetRef.current)
      leftLightRef.current.target = leftTargetRef.current;
  }, []);

  useFrame((state) => {
    if (!rightLightRef.current || !rightTargetRef.current || !leftLightRef.current || !leftTargetRef.current) return;

    const cycleDuration = 22 / 18;
    const phase = (state.clock.elapsedTime % cycleDuration) / cycleDuration;
    const z = -10 + phase * 18;
    const pulse = THREE.MathUtils.smoothstep(phase, 0.16, 0.48) * (1 - THREE.MathUtils.smoothstep(phase, 0.48, 0.82));

    rightLightRef.current.position.z = z;
    rightTargetRef.current.position.z = z;
    rightLightRef.current.intensity = 9 * pulse;
    rightLightRef.current.target.updateMatrixWorld();

    // Dedicated pass for the visible left-side opening near the left door/window cluster.
    const leftZ = -8.6 + phase * 3.2;
    leftLightRef.current.position.z = leftZ;
    leftTargetRef.current.position.z = leftZ;
    leftLightRef.current.intensity = 9 * pulse;
    leftLightRef.current.target.updateMatrixWorld();
  });

  return (
    <>
      <object3D ref={rightTargetRef} position={[1.25, 1.35, -10]} />
      <spotLight
        ref={rightLightRef}
        position={[3.15, 1.55, -10]}
        color="#FFB366"
        angle={0.48}
        penumbra={0.9}
        distance={8.5}
        decay={2.4}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-bias={-0.0008}
      />

      <object3D ref={leftTargetRef} position={[-1.7, 1.35, -7.2]} />
      <spotLight
        ref={leftLightRef}
        position={[-2.75, 1.52, -7.2]}
        color="#FFB366"
        angle={0.5}
        penumbra={0.88}
        distance={4.6}
        decay={2.5}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-bias={-0.0008}
      />
    </>
  );
}

// Reference framing, tuned for a landscape desktop viewport.
const DESKTOP_ASPECT = 16 / 9;
const BASE_FOV = 75;
const BASE_POS = new THREE.Vector3(-1.0, 1.55, 0.5);
const BASE_LOOK = new THREE.Vector3(2.5, 1.7, -1.5);
// How far left the camera slides at the narrowest aspect we handle. The
// left wall is at x = -2, so about -1.85 is the practical limit.
const PORTRAIT_POS_X = -1.65;
const PORTRAIT_FOV = 85;
const NARROWEST_ASPECT = 0.45; // ~iPhone portrait

/**
 * Reframe for portrait viewports.
 *
 * A perspective camera's `fov` is vertical, so a tall narrow viewport sees
 * far less horizontally: at 16:9 the scene spans ~104 degrees across, at
 * 390x844 only ~39. The wall poster subtends ~42 degrees, so on a phone
 * both its left edge and the "Click Here" graffiti fall outside the frame.
 *
 * Widening fov alone would need ~113 degrees vertical and look fisheyed, so
 * this does two cheaper things together: slide the camera toward the left
 * wall (the poster is on the right, so backing away shrinks the angle it
 * subtends) and open fov part of the way. Both interpolate with aspect, so
 * desktop keeps exactly its current framing.
 */
function framingFor(aspect: number) {
  if (aspect >= DESKTOP_ASPECT) return { fov: BASE_FOV, x: BASE_POS.x };
  const t = THREE.MathUtils.clamp(
    (DESKTOP_ASPECT - aspect) / (DESKTOP_ASPECT - NARROWEST_ASPECT),
    0,
    1,
  );
  // Ease so mid-range laptop/tablet aspects barely move.
  const e = t * t;
  return {
    fov: THREE.MathUtils.lerp(BASE_FOV, PORTRAIT_FOV, e),
    x: THREE.MathUtils.lerp(BASE_POS.x, PORTRAIT_POS_X, e),
  };
}

/** Imperatively set camera position + lookAt so nothing can override it */
function SetupCamera() {
  const { camera } = useThree();
  const basePos = useRef(BASE_POS.clone());
  const baseLook = useRef(BASE_LOOK.clone());
  const bumpRef = useRef({
    nextTime: 0.8,
    strength: 0,
    decay: 0.82,
    seed: Math.random() * 1000,
  });

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Re-derive framing every frame: cheap, and it tracks orientation
    // changes and mobile URL-bar collapse without a resize listener.
    const aspect = state.size.width / Math.max(state.size.height, 1);
    const framing = framingFor(aspect);
    basePos.current.x = framing.x;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = framing.fov;
    }

    const bump = bumpRef.current;
    if (t >= bump.nextTime) {
      bump.strength = 0.006 + Math.random() * 0.015;
      bump.decay = 0.78 + Math.random() * 0.12;
      bump.seed = Math.random() * 1000;
      bump.nextTime = t + 0.35 + Math.random() * 1.2;
    }

    bump.strength *= bump.decay;

    const jitterX =
      Math.sin(t * 8.1 + bump.seed) * 0.003 +
      Math.sin(t * 17.3 + bump.seed * 0.37) * 0.0018 +
      Math.sin(t * 31.7 + bump.seed * 0.12) * 0.0009;
    const jitterY =
      Math.sin(t * 10.4 + bump.seed * 0.51) * 0.0025 +
      Math.sin(t * 23.8 + bump.seed * 0.19) * 0.0014;
    const jitterZ =
      Math.sin(t * 7.6 + bump.seed * 0.23) * 0.004 +
      Math.sin(t * 15.1 + bump.seed * 0.63) * 0.0022;

    const impulse = bump.strength;
    const x = basePos.current.x + jitterX + impulse * 0.25;
    const y = basePos.current.y + jitterY + impulse;
    const z = basePos.current.z + jitterZ - impulse * 0.45;

    camera.position.set(x, y, z);
    camera.lookAt(
      baseLook.current.x + jitterX * 0.8,
      baseLook.current.y + jitterY * 0.7 + impulse * 0.18,
      baseLook.current.z + jitterZ * 0.5 - impulse * 0.2,
    );
    camera.updateProjectionMatrix();
  });
  return null;
}

function Scene({ compact }: { compact: boolean }) {
  return (
    <>
      {/* Camera: seated on LEFT side, looking out the right-side windows */}
      <SetupCamera />

      {/* Lighting — warm interior glow */}
      <ambientLight intensity={0.42} color="#ffffff" />
      {/* Main overhead lights along the car */}
      <pointLight
        position={[0, 2.7, 0]}
        intensity={5.4}
        color="#FFD4A8"
        distance={20}
        decay={2}
      />
      <pointLight
        position={[0, 2.7, -5]}
        intensity={3.8}
        color="#FFD4A8"
        distance={18}
        decay={2}
      />
      <pointLight
        position={[0, 2.7, 5]}
        intensity={3.8}
        color="#FFD4A8"
        distance={18}
        decay={2}
      />
      <pointLight
        position={[-1.2, 1.2, 2.5]}
        intensity={1.1}
        color="#cfd6df"
        distance={11}
        decay={2.4}
      />

      {/* Animated tunnel light spill through windows */}
      <TunnelLightSpill />

      {/* Fog — denser for humid in-car atmosphere */}
      <fog attach="fog" args={["#292624", 1.85, 12.8]} />

      {/* Train interior geometry */}
      <TrainInterior />

      {/* In-scene info elements */}
      <LEDTicker />
      <PosterFrame />

      {/* Atmospheric dust particles */}
      <DustParticles />

      {/* Tunnel outside windows */}
      <TunnelEnvironment />
      <TunnelLights side="right" />
      <TunnelLights side="left" count={2} zOffset={-7.2} intensityMultiplier={2.4} />

      {/* Post-processing */}
      <PostProcessingEffects lightweight={compact} />

    </>
  );
}

export default function SubwayScene() {
  // The sticky train-stage never leaves the viewport geometrically — it gets
  // covered by <main class="below-train"> scrolling over it. Pause the whole
  // render loop (5-pass postprocessing, shadow maps, tunnel loops) whenever
  // main's top edge crosses the viewport top, i.e. the hero is fully hidden.
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const main = document.querySelector(".below-train");
    if (!main) return;
    const io = new IntersectionObserver(
      ([entry]) => setCovered(entry.isIntersecting),
      // Shrink the observation root to a zero-height line at the viewport
      // top — `main` intersects it exactly while it spans that line.
      { rootMargin: "0px 0px -100% 0px" },
    );
    io.observe(main);
    return () => io.disconnect();
  }, []);

  // Phones render this scene at a real cost: two shadow-casting spotlights
  // plus a five-pass effect chain. Tracked from a media query rather than a
  // prop — the component is dynamically imported with ssr:false, so there is
  // no hydration mismatch, and the breakpoint matches the CSS one.
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const apply = () => setIsCompact(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="canvas-container">
      <Canvas
        frameloop={covered ? "never" : "always"}
        shadows={!isCompact}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.5,
        }}
        dpr={isCompact ? [1, 1.25] : [1, 1.5]}
        style={{ background: "#0a0a0a" }}
      >
        <Scene compact={isCompact} />
      </Canvas>
    </div>
  );
}
