"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { usePortfolioTheme, type PortfolioTheme } from "@/providers/ThemeProvider";
import { OpticalMonolith } from "./OpticalMonolith";
import { OrbitalShards } from "./OrbitalShards";
import { CameraRig } from "./CameraRig";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function AtmosphericBackdrop({ theme }: { theme: PortfolioTheme }) {
  const bgTarget = useMemo(
    () => new THREE.Color(theme === "obsidian" ? "#0C1017" : "#F4F6FA"),
    [theme],
  );
  const currentBg = useMemo(() => new THREE.Color("#0C1017"), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    currentBg.lerp(bgTarget, Math.min(1, delta * 5));
    state.scene.background = currentBg;
    if (state.scene.fog && state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.color.copy(currentBg);
    }
  });

  return <fog attach="fog" args={["#0C1017", 6.5, 16.5]} />;
}

function StaticCssFallback({ theme }: { theme: PortfolioTheme }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          theme === "obsidian"
            ? "radial-gradient(60% 50% at 75% 32%, rgba(79,139,255,0.16), transparent 70%), radial-gradient(40% 35% at 25% 75%, rgba(245,165,36,0.08), transparent 70%), #0C1017"
            : "radial-gradient(60% 50% at 75% 32%, rgba(37,99,235,0.10), transparent 70%), #F4F6FA",
      }}
    />
  );
}

export default function SceneCanvas() {
  const { theme } = usePortfolioTheme();
  const [dpr, setDpr] = useState<number | [number, number]>([1, 1.75]);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const isVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true,
  );
  const eventSource =
    typeof document !== "undefined" ? document.body : undefined;

  return (
    <WebGLErrorBoundary fallback={<StaticCssFallback theme={theme} />}>
      <div
        aria-hidden="true"
        className="webgl-scene-stage pointer-events-none fixed inset-0 -z-10 h-full w-full"
      >
        <Canvas
          shadows="percentage"
          dpr={dpr}
          frameloop={isVisible ? "always" : "demand"}
          eventSource={eventSource}
          eventPrefix="client"
          camera={{ position: [0, 0, 6.2], fov: 46, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
        >
          <AtmosphericBackdrop theme={theme} />

          <PerformanceMonitor
            onDecline={() => setDpr(1)}
            onIncline={() => setDpr([1, 1.75])}
            flipflops={3}
            onFallback={() => setDpr(1)}
          />

          <ambientLight intensity={theme === "obsidian" ? 0.35 : 0.72} />
          <directionalLight
            position={[5, 6, 4]}
            intensity={theme === "obsidian" ? 1.85 : 1.45}
            color="#DBEAFE"
            castShadow
          />
          <pointLight
            position={[-4, -2, 3]}
            intensity={theme === "obsidian" ? 2.4 : 1.1}
            color="#4F8BFF"
            distance={14}
          />
          <pointLight
            position={[3.5, 2.2, 2.5]}
            intensity={theme === "obsidian" ? 1.35 : 0.65}
            color="#F5A524"
            distance={11}
          />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#4F8BFF"
              position={[0, 5, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 3, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#F5A524"
              position={[6, 1, -2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={4}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#E2E8F0"
              position={[-6, -2, 3]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[8, 4, 1]}
            />
          </Environment>

          <OpticalMonolith theme={theme} reducedMotion={reducedMotion} />
          <OrbitalShards theme={theme} reducedMotion={reducedMotion} />
          <CameraRig reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
