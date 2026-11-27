export interface ScrollSceneState {
  /** Normalized scroll progress across the full page: 0 -> 1 */
  progress: number;
  /** Instantaneous scroll velocity clamped for smooth parallax */
  velocity: number;
  /** Normalized pointer coordinates (-1 -> 1) updated from mouse & touch */
  pointerX: number;
  pointerY: number;
  /** Active chapter index (0 Hero, 1 About, 2 Work, 3 Skills, 4 Journey, 5 Certs, 6 Contact) */
  activeChapter: number;
  /** Impulse value decaying over time when user clicks the 3D monolith */
  pulse: number;
  /** Optional accent color override when inspecting or hovering a specific flagship project */
  accentHex: string | null;
}

/**
 * Shared mutable store written by GSAP ScrollTrigger & pointer handlers
 * and read directly inside R3F useFrame — zero React re-renders per frame.
 */
export const scrollSceneState: ScrollSceneState = {
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
  activeChapter: 0,
  pulse: 0,
  accentHex: null,
};

export function triggerMonolithPulse(intensity = 1) {
  scrollSceneState.pulse = Math.max(scrollSceneState.pulse, intensity);
}

export function setSceneAccent(hex: string | null) {
  scrollSceneState.accentHex = hex;
}
