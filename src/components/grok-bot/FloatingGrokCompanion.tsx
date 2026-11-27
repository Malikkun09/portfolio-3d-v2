"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RotateCcw, Shuffle, Sparkles, X } from "lucide-react";
import {
  getBotShapeMeta,
  getGrokBotSnapshot,
  randomizeGrokBotShape,
  replayGrokPreloader,
  setGrokBotReaction,
  subscribeGrokBot,
  type GrokBotMood,
} from "@/lib/bot-state";
import { scrollSceneState, triggerMonolithPulse } from "@/lib/scroll-state";
import { GrokBotFace } from "./GrokBotFace";

const POKE_REACTIONS: { mood: GrokBotMood; line: string }[] = [
  { mood: "happy", line: "Hehe! Ready to explore Malik's work?" },
  { mood: "wink", line: "Psst — click the 3D monolith too!" },
  { mood: "excited", line: "All 11 certificates have full-res zoom!" },
  { mood: "curious", line: "Try shuffling my bot shape below!" },
];

export function FloatingGrokCompanion() {
  const botState = useSyncExternalStore(
    subscribeGrokBot,
    getGrokBotSnapshot,
    getGrokBotSnapshot,
  );
  const [dockOpen, setDockOpen] = useState(false);
  const [sleepy, setSleepy] = useState(false);
  const [dizzy, setDizzy] = useState(false);
  const [pokeIndex, setPokeIndex] = useState(0);
  const [localLine, setLocalLine] = useState<string | null>(null);
  const lineTimerRef = useRef<number>(0);

  // Track user idle -> sleepy, and fast scroll velocity -> dizzy!
  useEffect(() => {
    let idleTimer = 0;
    let dizzyTimer = 0;
    let rafId = 0;

    const scheduleSleep = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setSleepy(true);
      }, 15_000);
    };

    const resetIdle = () => {
      setSleepy(false);
      scheduleSleep();
    };

    scheduleSleep();
    window.addEventListener("pointermove", resetIdle, { passive: true });
    window.addEventListener("keydown", resetIdle, { passive: true });
    window.addEventListener("scroll", resetIdle, { passive: true });
    window.addEventListener("touchstart", resetIdle, { passive: true });

    const monitorVelocity = () => {
      if (Math.abs(scrollSceneState.velocity) > 2.65) {
        setDizzy(true);
        window.clearTimeout(dizzyTimer);
        dizzyTimer = window.setTimeout(() => setDizzy(false), 900);
      }
      rafId = window.requestAnimationFrame(monitorVelocity);
    };
    rafId = window.requestAnimationFrame(monitorVelocity);

    return () => {
      window.clearTimeout(idleTimer);
      window.clearTimeout(dizzyTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", resetIdle);
      window.removeEventListener("keydown", resetIdle);
      window.removeEventListener("scroll", resetIdle);
      window.removeEventListener("touchstart", resetIdle);
    };
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(lineTimerRef.current);
  }, []);

  if (!botState.preloaderDone) return null;

  const meta = getBotShapeMeta(botState.shape);

  const effectiveMood: GrokBotMood = dizzy
    ? "dizzy"
    : botState.mood !== "idle" && botState.mood !== "searching"
      ? botState.mood
      : sleepy
        ? "sleepy"
        : "idle";

  const activeBubble = dizzy
    ? "Whoa, fast scroll!"
    : botState.message ?? localLine ?? (sleepy ? "Zzz... move cursor!" : null);

  const handleBotClick = () => {
    const reaction = POKE_REACTIONS[pokeIndex % POKE_REACTIONS.length];
    setPokeIndex((prev) => prev + 1);
    setDockOpen((prev) => !prev);
    setGrokBotReaction(reaction.mood, null);
    setLocalLine(reaction.line);
    triggerMonolithPulse(0.75);

    window.clearTimeout(lineTimerRef.current);
    lineTimerRef.current = window.setTimeout(() => {
      setLocalLine(null);
      setGrokBotReaction("idle", null);
    }, 3200);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {/* Contextual Speech Bubble */}
      {activeBubble && (
        <div
          role="status"
          aria-live="polite"
          className="surface-panel-strong max-w-[230px] rounded-2xl rounded-br-sm px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] shadow-xl"
        >
          {activeBubble}
        </div>
      )}

      {/* Expandable Mini Bot Control Dock */}
      {dockOpen && (
        <div className="surface-panel-strong w-60 rounded-2xl p-3.5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
            <div>
              <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                {meta.label}
              </p>
              <p className="font-mono-telemetry text-[11px] text-[var(--ink-muted)]">
                Tracking cursor · {effectiveMood}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDockOpen(false)}
              aria-label="Close bot menu"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--ink-secondary)] hover:bg-[var(--accent-cobalt-soft)] hover:text-[var(--ink-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                randomizeGrokBotShape();
                triggerMonolithPulse(0.9);
                window.clearTimeout(lineTimerRef.current);
                lineTimerRef.current = window.setTimeout(() => {
                  setGrokBotReaction("idle", null);
                }, 2600);
              }}
              className="flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl bg-[var(--accent-cobalt-soft)] px-3 text-left text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-cobalt)] hover:text-white"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Randomize Grok Bot shape</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerMonolithPulse(1.2);
                setGrokBotReaction("excited", "Pulsed the 3D monolith!");
                window.clearTimeout(lineTimerRef.current);
                lineTimerRef.current = window.setTimeout(() => {
                  setGrokBotReaction("idle", null);
                }, 2200);
              }}
              className="flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] px-3 text-left text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-primary)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
              <span>Pulse 3D monolith</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDockOpen(false);
                replayGrokPreloader();
              }}
              className="flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] px-3 text-left text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" aria-hidden="true" />
              <span>Replay searching intro</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Clickable Cursor-Tracking Grok Bot Button */}
      <button
        type="button"
        onClick={handleBotClick}
        aria-label={`Interact with ${meta.label} companion`}
        aria-expanded={dockOpen}
        className="group relative flex h-[84px] w-[84px] cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <GrokBotFace
          shape={botState.shape}
          mood={effectiveMood}
          size={80}
          trackCursor
          accentOverride={botState.accentOverride}
        />
      </button>
    </div>
  );
}
