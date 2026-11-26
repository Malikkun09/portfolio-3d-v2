"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollSceneState } from "@/lib/scroll-state";

interface CameraRigProps {
  reducedMotion: boolean;
}

export function CameraRig({ reducedMotion }: CameraRigProps) {
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const currentLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const progress = scrollSceneState.progress;
    const px = reducedMotion ? 0 : scrollSceneState.pointerX;
    const py = reducedMotion ? 0 : scrollSceneState.pointerY;

    const camX = px * 0.32 + Math.sin(progress * Math.PI * 2) * 0.45;
    const camY = py * 0.22 - progress * 0.35;
    const camZ = 6.2 + Math.sin(progress * Math.PI) * 0.65;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      camX,
      3.5,
      delta,
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      camY,
      3.5,
      delta,
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      camZ,
      3.5,
      delta,
    );

    targetLookAt.set(
      Math.sin(progress * Math.PI) * 0.15,
      -progress * 0.1,
      0,
    );
    currentLookAt.lerp(targetLookAt, Math.min(1, delta * 4));
    state.camera.lookAt(currentLookAt);
  });

  return null;
}
