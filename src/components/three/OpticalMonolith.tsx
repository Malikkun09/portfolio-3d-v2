"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollSceneState, triggerMonolithPulse } from "@/lib/scroll-state";
import type { PortfolioTheme } from "@/providers/ThemeProvider";

interface OpticalMonolithProps {
  theme: PortfolioTheme;
  reducedMotion: boolean;
}

const SLAB_CONFIGS = [
  { offset: [-1.75, 0.72, -0.35], rot: [0.18, 0.42, 0.12], size: [1.05, 0.64, 0.06] },
  { offset: [1.75, 0.52, 0.25], rot: [-0.14, -0.38, -0.08], size: [1.05, 0.64, 0.06] },
  { offset: [-1.55, -0.78, 0.35], rot: [-0.22, 0.28, -0.14], size: [0.95, 0.58, 0.06] },
  { offset: [1.62, -0.68, -0.25], rot: [0.16, -0.32, 0.14], size: [0.95, 0.58, 0.06] },
] as const;

const FRESNEL_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uHover;
  varying vec3 vNormalWorld;
  varying vec3 vViewPosition;
  varying float vWave;

  void main() {
    vec3 pos = position;
    float ripple = sin(pos.y * 3.8 + uTime * 1.45) * cos(pos.x * 3.1 - uTime * 1.1);
    float pulseWave = sin(length(pos) * 7.0 - uTime * 6.0) * uPulse * 0.14;
    float disp = ripple * (0.045 + uHover * 0.045) + pulseWave;
    pos += normal * disp;
    vWave = ripple;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormalWorld = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRESNEL_FRAGMENT = /* glsl */ `
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform vec3 uBaseTint;
  uniform float uPulse;
  uniform float uHover;
  uniform float uOpacity;
  varying vec3 vNormalWorld;
  varying vec3 vViewPosition;
  varying float vWave;

  void main() {
    vec3 normal = normalize(vNormalWorld);
    if (!gl_FrontFacing) {
      normal = -normal;
    }
    vec3 viewDir = normalize(vViewPosition);
    float ndotv = max(dot(normal, viewDir), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.75);
    float rimSharp = pow(1.0 - ndotv, 5.5);

    float spectral = clamp(vWave * 0.5 + 0.5, 0.0, 1.0);
    vec3 rimColor = mix(uPrimaryColor, uSecondaryColor, spectral * 0.38 + uPulse * 0.45);
    vec3 color = mix(uBaseTint, rimColor, clamp(fresnel * (1.25 + uHover * 0.55) + uPulse * 0.4, 0.0, 1.0));
    color += rimColor * rimSharp * (0.65 + uPulse * 0.85);

    float alpha = clamp(fresnel * uOpacity + 0.08 + uPulse * 0.22, 0.0, 0.92);
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const DARK_TINT = new THREE.Color("#111A2B");
const LIGHT_TINT = new THREE.Color("#DBEAFE");

export function OpticalMonolith({ theme, reducedMotion }: OpticalMonolithProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const slabRefs = useRef<(THREE.Mesh | null)[]>([]);
  const hoveredRef = useRef(false);
  const hoverSmoothRef = useRef(0);
  const targetAccent = useMemo(() => new THREE.Color("#4F8BFF"), []);

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uHover: { value: 0 },
      uPrimaryColor: { value: new THREE.Color("#4F8BFF") },
      uSecondaryColor: { value: new THREE.Color("#F5A524") },
      uBaseTint: { value: new THREE.Color("#131C2E") },
      uOpacity: { value: 0.68 },
    }),
    [],
  );

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const progress = scrollSceneState.progress;
    const velocity = scrollSceneState.velocity;

    scrollSceneState.pulse = THREE.MathUtils.damp(
      scrollSceneState.pulse,
      0,
      3.4,
      delta,
    );
    const pulse = scrollSceneState.pulse;

    hoverSmoothRef.current = THREE.MathUtils.damp(
      hoverSmoothRef.current,
      hoveredRef.current ? 1 : 0,
      6,
      delta,
    );

    const mat = shaderMatRef.current;
    if (mat) {
      targetAccent.set(
        scrollSceneState.accentHex ??
          (theme === "obsidian" ? "#4F8BFF" : "#2563EB"),
      );
      mat.uniforms.uPrimaryColor.value.lerp(targetAccent, delta * 4);
      mat.uniforms.uBaseTint.value.lerp(
        theme === "obsidian" ? DARK_TINT : LIGHT_TINT,
        delta * 4,
      );
      mat.uniforms.uOpacity.value = THREE.MathUtils.damp(
        mat.uniforms.uOpacity.value,
        theme === "obsidian" ? 0.72 : 0.52,
        4,
        delta,
      );
      if (!reducedMotion) {
        mat.uniforms.uTime.value = elapsed;
      }
      mat.uniforms.uPulse.value = pulse;
      mat.uniforms.uHover.value = hoverSmoothRef.current;
    }

    if (!rootRef.current) return;

    let targetX = 1.65;
    let targetY = 0.08;
    let targetZ = 0;
    let targetScale = 1.0;
    let slabSpread = 0;

    if (progress < 0.16) {
      const t = progress / 0.16;
      targetX = THREE.MathUtils.lerp(1.65, -1.35, t);
      targetY = THREE.MathUtils.lerp(0.08, 0.18, t);
      targetZ = THREE.MathUtils.lerp(0, -0.4, t);
      targetScale = THREE.MathUtils.lerp(1.02, 0.92, t);
      slabSpread = THREE.MathUtils.smoothstep(progress, 0.06, 0.16);
    } else if (progress < 0.34) {
      const t = (progress - 0.16) / 0.18;
      targetX = THREE.MathUtils.lerp(-1.35, 2.05, t);
      targetY = THREE.MathUtils.lerp(0.18, -0.25, t);
      targetZ = THREE.MathUtils.lerp(-0.4, -1.65, t);
      targetScale = THREE.MathUtils.lerp(0.92, 0.78, t);
      slabSpread = 1 - THREE.MathUtils.smoothstep(progress, 0.24, 0.34);
    } else if (progress < 0.62) {
      const t = (progress - 0.34) / 0.28;
      targetX = THREE.MathUtils.lerp(2.05, -1.65, t);
      targetY = THREE.MathUtils.lerp(-0.25, 0.25, t);
      targetZ = THREE.MathUtils.lerp(-1.65, -1.1, t);
      targetScale = THREE.MathUtils.lerp(0.78, 0.86, t);
      slabSpread = 0.25;
    } else if (progress < 0.84) {
      const t = (progress - 0.62) / 0.22;
      targetX = THREE.MathUtils.lerp(-1.65, 1.55, t);
      targetY = THREE.MathUtils.lerp(0.25, 0.1, t);
      targetZ = THREE.MathUtils.lerp(-1.1, -0.75, t);
      targetScale = THREE.MathUtils.lerp(0.86, 0.92, t);
      slabSpread = 0.45 * (1 - t);
    } else {
      const t = Math.min(1, (progress - 0.84) / 0.16);
      targetX = THREE.MathUtils.lerp(1.55, 1.15, t);
      targetY = THREE.MathUtils.lerp(0.1, 0.0, t);
      targetZ = THREE.MathUtils.lerp(-0.75, -0.2, t);
      targetScale = THREE.MathUtils.lerp(0.92, 1.0, t);
      slabSpread = 0.18 * t;
    }

    const isNarrow = state.viewport.width < 6.4;
    if (isNarrow) {
      targetX *= 0.24;
      targetY += 0.32;
      targetScale *= 0.72;
    }

    const floatY = reducedMotion ? 0 : Math.sin(elapsed * 0.85) * 0.09;
    const px = reducedMotion ? 0 : scrollSceneState.pointerX * 0.28;
    const py = reducedMotion ? 0 : scrollSceneState.pointerY * 0.2;

    rootRef.current.position.x = THREE.MathUtils.damp(
      rootRef.current.position.x,
      targetX + px,
      4.5,
      delta,
    );
    rootRef.current.position.y = THREE.MathUtils.damp(
      rootRef.current.position.y,
      targetY + floatY + py,
      4.5,
      delta,
    );
    rootRef.current.position.z = THREE.MathUtils.damp(
      rootRef.current.position.z,
      targetZ,
      4.5,
      delta,
    );

    const pulseScale = 1 + pulse * 0.09 + hoverSmoothRef.current * 0.04;
    const finalScale = targetScale * pulseScale;
    rootRef.current.scale.setScalar(
      THREE.MathUtils.damp(rootRef.current.scale.x, finalScale, 5.5, delta),
    );

    if (!reducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y +=
          delta * (0.24 + Math.abs(velocity) * 0.12 + pulse * 0.9);
        coreRef.current.rotation.x = THREE.MathUtils.damp(
          coreRef.current.rotation.x,
          0.35 + progress * Math.PI * 1.4 + scrollSceneState.pointerY * 0.35,
          4,
          delta,
        );
      }
      if (shellRef.current) {
        shellRef.current.rotation.y -= delta * (0.14 + pulse * 0.45);
        shellRef.current.rotation.z = Math.sin(elapsed * 0.45) * 0.18;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z += delta * 0.22;
        ringARef.current.rotation.x =
          Math.PI * 0.38 + Math.sin(elapsed * 0.4) * 0.12;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.z -= delta * 0.16;
        ringBRef.current.rotation.y = Math.PI * 0.26 + progress * Math.PI;
      }
    }

    slabRefs.current.forEach((slab, idx) => {
      if (!slab) return;
      const cfg = SLAB_CONFIGS[idx];
      const activeSpread = slabSpread + pulse * 0.35;
      const sx = cfg.offset[0] * activeSpread;
      const sy = cfg.offset[1] * activeSpread;
      const sz = cfg.offset[2] * activeSpread;
      slab.position.x = THREE.MathUtils.damp(slab.position.x, sx, 4.2, delta);
      slab.position.y = THREE.MathUtils.damp(slab.position.y, sy, 4.2, delta);
      slab.position.z = THREE.MathUtils.damp(slab.position.z, sz, 4.2, delta);

      const s = THREE.MathUtils.lerp(
        0.001,
        1,
        Math.min(1, activeSpread * 1.15),
      );
      slab.scale.setScalar(THREE.MathUtils.damp(slab.scale.x, s, 5, delta));

      if (!reducedMotion) {
        slab.rotation.x = cfg.rot[0] + Math.sin(elapsed * 0.7 + idx) * 0.06;
        slab.rotation.y = cfg.rot[1] + Math.cos(elapsed * 0.6 + idx) * 0.08;
      }
    });
  });

  const coreColor = theme === "obsidian" ? "#111927" : "#1E293B";
  const ringColor = theme === "obsidian" ? "#4F8BFF" : "#2563EB";
  const amberColor = "#F5A524";

  return (
    <group
      ref={rootRef}
      position={[1.65, 0.08, 0]}
      onPointerOver={(event) => {
        event.stopPropagation();
        hoveredRef.current = true;
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        hoveredRef.current = false;
        document.body.style.cursor = "auto";
      }}
      onClick={(event) => {
        event.stopPropagation();
        triggerMonolithPulse(1);
      }}
    >
      {/* Inner Glowing Energy Core */}
      <mesh scale={0.54}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={ringColor}
          emissive={ringColor}
          emissiveIntensity={theme === "obsidian" ? 2.1 : 1.0}
          roughness={0.15}
          metalness={0.5}
        />
      </mesh>

      {/* Inner Obsidian Architectural Core */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.02, 0]} />
        <meshPhysicalMaterial
          color={coreColor}
          metalness={0.88}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.06}
          reflectivity={1}
          transparent
          opacity={0.92}
          flatShading
        />
      </mesh>

      {/* Outer Optical Fresnel GLSL Shell */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.44, 3]} />
        <shaderMaterial
          ref={shaderMatRef}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          uniforms={initialUniforms}
          vertexShader={FRESNEL_VERTEX}
          fragmentShader={FRESNEL_FRAGMENT}
        />
      </mesh>

      {/* Precision Wireframe Edge Cage */}
      <mesh scale={1.48}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color={ringColor}
          wireframe
          transparent
          opacity={theme === "obsidian" ? 0.24 : 0.18}
        />
      </mesh>

      {/* Primary Orbital Gyroscope Ring */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.38, 0.2, 0]}>
        <torusGeometry args={[1.94, 0.016, 12, 96]} />
        <meshStandardMaterial
          color={ringColor}
          emissive={ringColor}
          emissiveIntensity={theme === "obsidian" ? 1.55 : 0.75}
          roughness={0.18}
          metalness={0.9}
        />
      </mesh>

      {/* Secondary Amber Telemetry Ring */}
      <mesh ref={ringBRef} rotation={[-Math.PI * 0.25, 0.4, 0.3]}>
        <torusGeometry args={[2.22, 0.011, 12, 96]} />
        <meshStandardMaterial
          color={amberColor}
          emissive={amberColor}
          emissiveIntensity={theme === "obsidian" ? 1.2 : 0.55}
          roughness={0.22}
          metalness={0.85}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* 4 Architectural Glass Slabs that unfold in the About chapter */}
      {SLAB_CONFIGS.map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            slabRefs.current[idx] = el;
          }}
          scale={0.001}
        >
          <boxGeometry args={cfg.size} />
          <meshPhysicalMaterial
            color={theme === "obsidian" ? "#1E293B" : "#E2E8F0"}
            metalness={0.35}
            roughness={0.14}
            transmission={0.55}
            thickness={0.4}
            ior={1.45}
            transparent
            opacity={0.78}
          />
        </mesh>
      ))}
    </group>
  );
}
