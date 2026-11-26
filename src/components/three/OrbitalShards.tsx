"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollSceneState } from "@/lib/scroll-state";
import type { PortfolioTheme } from "@/providers/ThemeProvider";

interface OrbitalShardsProps {
  theme: PortfolioTheme;
  reducedMotion: boolean;
  count?: number;
}

interface ShardSeed {
  radius: number;
  angle: number;
  yOffset: number;
  speed: number;
  scale: number;
  tilt: number;
}

export function OrbitalShards({
  theme,
  reducedMotion,
  count = 52,
}: OrbitalShardsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<ShardSeed[]>(() => {
    const items: ShardSeed[] = [];
    // Deterministic pseudo-random distribution for clean hydration & repeatable aesthetics
    let s = 1337;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      items.push({
        radius: 2.6 + rand() * 5.2,
        angle: rand() * Math.PI * 2,
        yOffset: (rand() - 0.5) * 6.5,
        speed: 0.05 + rand() * 0.12,
        scale: 0.03 + rand() * 0.065,
        tilt: rand() * Math.PI,
      });
    }
    return items;
  }, [count]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const elapsed = reducedMotion ? 1.5 : state.clock.elapsedTime;
    const scrollOffset = scrollSceneState.progress * 3.2;
    const pulseBoost = 1 + scrollSceneState.pulse * 0.25;

    for (let i = 0; i < seeds.length; i++) {
      const seed = seeds[i];
      const theta = seed.angle + elapsed * seed.speed + scrollOffset * 0.35;
      const r = seed.radius * pulseBoost;

      dummy.position.set(
        Math.cos(theta) * r,
        seed.yOffset + Math.sin(elapsed * 0.6 + i) * 0.18 - scrollSceneState.progress * 1.4,
        Math.sin(theta) * r - 1.8,
      );
      dummy.rotation.set(
        seed.tilt + elapsed * 0.35,
        theta * 0.6,
        seed.tilt * 0.5,
      );
      dummy.scale.setScalar(seed.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={theme === "obsidian" ? "#8EB6FF" : "#3B82F6"}
        metalness={0.78}
        roughness={0.22}
        transparent
        opacity={theme === "obsidian" ? 0.58 : 0.34}
      />
    </instancedMesh>
  );
}
