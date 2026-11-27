"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import {
  getBotShapeMeta,
  getGrokBotSnapshot,
  markPreloaderFinished,
  pickRandomBotShape,
  setGrokBotShape,
  subscribeGrokBot,
  type GrokBotMood,
} from "@/lib/bot-state";
import { GrokBotFace } from "./GrokBotFace";

const BOOT_MESSAGES = [
  "Searching Malik's builds & shaders...",
  "Calibrating 3D optical monolith...",
  "Indexing 13 projects & 11 certificates...",
  "Found everything! Welcome in.",
];

export function GrokPreloader() {
  const botState = useSyncExternalStore(
    subscribeGrokBot,
    getGrokBotSnapshot,
    getGrokBotSnapshot,
  );
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phaseMood, setPhaseMood] = useState<GrokBotMood>("searching");
  const overlayRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const didRandomizeInitialRef = useRef(false);

  // Pick a random Grok Bot shape on initial mount (client-only to avoid hydration mismatch)
  useEffect(() => {
    if (!didRandomizeInitialRef.current) {
      didRandomizeInitialRef.current = true;
      setGrokBotShape(pickRandomBotShape());
    }
  }, []);

  useEffect(() => {
    if (botState.preloaderDone) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let cancelled = false;
    let rafId = 0;
    let finishTimer = 0;

    // Reset visible state cleanly via microtask when replaying
    const startTimer = window.setTimeout(() => {
      if (cancelled) return;
      setVisible(true);
      setProgress(0);
      setPhaseMood("searching");

      if (topCurtainRef.current) gsap.set(topCurtainRef.current, { yPercent: 0 });
      if (bottomCurtainRef.current)
        gsap.set(bottomCurtainRef.current, { yPercent: 0 });
      if (centerCardRef.current)
        gsap.set(centerCardRef.current, { opacity: 1, scale: 1, y: 0 });

      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const duration = reducedMotion ? 450 : 1850;
      const startTs = performance.now();

      const animateLoad = (now: number) => {
        if (cancelled) return;
        const raw = Math.min(1, (now - startTs) / duration);
        // Smooth ease-out-cubic with realistic slight pause near 78%
        const eased = 1 - Math.pow(1 - raw, 2.7);
        const pct = Math.min(100, Math.round(eased * 100));
        setProgress(pct);

        if (raw < 1) {
          rafId = window.requestAnimationFrame(animateLoad);
          return;
        }

        // Loading done -> switch Grok Bot to HAPPY expression!
        setPhaseMood("happy");

        finishTimer = window.setTimeout(() => {
          if (cancelled) return;

          if (reducedMotion || !overlayRef.current) {
            document.body.style.overflow = prevOverflow;
            setVisible(false);
            markPreloaderFinished();
            return;
          }

          const tl = gsap.timeline({
            onComplete: () => {
              document.body.style.overflow = prevOverflow;
              setVisible(false);
              markPreloaderFinished();
            },
          });

          tl.to(centerCardRef.current, {
            y: -26,
            scale: 0.92,
            opacity: 0,
            duration: 0.42,
            ease: "power3.in",
          })
            .to(
              topCurtainRef.current,
              {
                yPercent: -102,
                duration: 0.72,
                ease: "power4.inOut",
              },
              "-=0.14",
            )
            .to(
              bottomCurtainRef.current,
              {
                yPercent: 102,
                duration: 0.72,
                ease: "power4.inOut",
              },
              "<",
            );
        }, reducedMotion ? 160 : 620);
      };

      rafId = window.requestAnimationFrame(animateLoad);
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.clearTimeout(finishTimer);
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [botState.preloaderRunId, botState.preloaderDone]);

  if (!visible) return null;

  const meta = getBotShapeMeta(botState.shape);
  const statusIndex =
    phaseMood === "happy"
      ? 3
      : progress < 36
        ? 0
        : progress < 72
          ? 1
          : 2;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Malik Fajar 3D Portfolio"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Split Architectural Curtains */}
      <div
        ref={topCurtainRef}
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 border-b border-white/10 bg-[#070B12]"
      />
      <div
        ref={bottomCurtainRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 border-t border-white/10 bg-[#070B12]"
      />

      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            phaseMood === "happy"
              ? "radial-gradient(45% 45% at 50% 48%, rgba(245,165,36,0.22), transparent 70%)"
              : `radial-gradient(45% 45% at 50% 48%, ${meta.glow.replace("0.45", "0.22")}, transparent 70%)`,
        }}
      />

      {/* Center Grok Bot Loader Card */}
      <div
        ref={centerCardRef}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <GrokBotFace
          shape={botState.shape}
          mood={phaseMood}
          size={146}
          trackCursor={false}
        />

        <div className="mt-7 flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor:
                phaseMood === "happy" ? "#F5A524" : meta.accent,
            }}
          />
          <span className="font-mono-telemetry text-xs tracking-wide text-slate-300">
            {meta.label} ·{" "}
            {phaseMood === "happy" ? "READY!" : "SEARCHING"}
          </span>
        </div>

        <p className="font-display mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {BOOT_MESSAGES[statusIndex]}
        </p>

        {/* Sleek Progress Track */}
        <div className="mt-6 w-64 sm:w-80">
          <div className="flex items-center justify-between font-mono-telemetry text-xs text-slate-400">
            <span>MALIKFAJAR.ME</span>
            <span className="text-white">{String(progress).padStart(2, "0")}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-[width,background-color] duration-150"
              style={{
                width: `${progress}%`,
                backgroundColor:
                  phaseMood === "happy" ? "#F5A524" : meta.accent,
              }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            document.body.style.overflow = "";
            setVisible(false);
            markPreloaderFinished();
          }}
          className="mt-6 cursor-pointer rounded-lg px-3 py-1.5 text-xs text-slate-500 transition-colors hover:text-slate-200"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
