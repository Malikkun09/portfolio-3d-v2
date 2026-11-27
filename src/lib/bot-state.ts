export type GrokBotShape =
  | "squircle"
  | "hex-core"
  | "orb-halo"
  | "cat-bot"
  | "capsule-visor"
  | "diamond-prism";

export type GrokBotMood =
  | "searching"
  | "happy"
  | "idle"
  | "excited"
  | "curious"
  | "dizzy"
  | "sleepy"
  | "wink";

export interface GrokBotMeta {
  id: GrokBotShape;
  label: string;
  accent: string;
  glow: string;
}

export const GROK_BOT_SHAPES: GrokBotMeta[] = [
  {
    id: "squircle",
    label: "Grok Pod",
    accent: "#4F8BFF",
    glow: "rgba(79, 139, 255, 0.45)",
  },
  {
    id: "hex-core",
    label: "Hex Sentinel",
    accent: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.45)",
  },
  {
    id: "orb-halo",
    label: "Orbital Halo",
    accent: "#818CF8",
    glow: "rgba(129, 140, 248, 0.45)",
  },
  {
    id: "cat-bot",
    label: "Neko Bot",
    accent: "#F5A524",
    glow: "rgba(245, 165, 36, 0.45)",
  },
  {
    id: "capsule-visor",
    label: "Cyber Visor",
    accent: "#2DD4BF",
    glow: "rgba(45, 212, 191, 0.45)",
  },
  {
    id: "diamond-prism",
    label: "Prism Core",
    accent: "#A78BFA",
    glow: "rgba(167, 139, 250, 0.45)",
  },
];

export interface GrokBotSnapshot {
  shape: GrokBotShape;
  mood: GrokBotMood;
  message: string | null;
  accentOverride: string | null;
  preloaderRunId: number;
  preloaderDone: boolean;
}

const listeners = new Set<() => void>();

let snapshot: GrokBotSnapshot = {
  shape: "squircle",
  mood: "searching",
  message: null,
  accentOverride: null,
  preloaderRunId: 1,
  preloaderDone: false,
};

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeGrokBot(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getGrokBotSnapshot(): GrokBotSnapshot {
  return snapshot;
}

export function pickRandomBotShape(exclude?: GrokBotShape): GrokBotShape {
  const pool = exclude
    ? GROK_BOT_SHAPES.filter((item) => item.id !== exclude)
    : GROK_BOT_SHAPES;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx]?.id ?? "squircle";
}

export function setGrokBotShape(shape: GrokBotShape) {
  snapshot = { ...snapshot, shape };
  emit();
}

export function randomizeGrokBotShape() {
  const next = pickRandomBotShape(snapshot.shape);
  snapshot = {
    ...snapshot,
    shape: next,
    mood: "happy",
    message: `Switched to ${getBotShapeMeta(next).label}!`,
  };
  emit();
  return next;
}

export function setGrokBotReaction(
  mood: GrokBotMood,
  message?: string | null,
  accentOverride?: string | null,
) {
  snapshot = {
    ...snapshot,
    mood,
    message: message !== undefined ? message : snapshot.message,
    accentOverride:
      accentOverride !== undefined ? accentOverride : snapshot.accentOverride,
  };
  emit();
}

export function clearGrokBotReaction() {
  snapshot = {
    ...snapshot,
    mood: "idle",
    message: null,
    accentOverride: null,
  };
  emit();
}

export function markPreloaderFinished() {
  snapshot = {
    ...snapshot,
    preloaderDone: true,
    mood: "idle",
    message: null,
  };
  emit();
}

export function replayGrokPreloader() {
  const nextShape = pickRandomBotShape(snapshot.shape);
  snapshot = {
    ...snapshot,
    shape: nextShape,
    mood: "searching",
    message: null,
    accentOverride: null,
    preloaderDone: false,
    preloaderRunId: snapshot.preloaderRunId + 1,
  };
  emit();
}

export function getBotShapeMeta(shape: GrokBotShape): GrokBotMeta {
  return (
    GROK_BOT_SHAPES.find((item) => item.id === shape) ?? GROK_BOT_SHAPES[0]
  );
}
