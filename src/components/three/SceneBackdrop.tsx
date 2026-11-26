"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(55% 45% at 72% 38%, rgba(79, 139, 255, 0.14), transparent 72%), var(--bg-canvas)",
      }}
    />
  ),
});

export function SceneBackdrop() {
  return <SceneCanvas />;
}
