"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, RotateCcw, Shuffle, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { triggerMonolithPulse } from "@/lib/scroll-state";
import {
  getBotShapeMeta,
  getGrokBotSnapshot,
  randomizeGrokBotShape,
  replayGrokPreloader,
  setGrokBotReaction,
  subscribeGrokBot,
} from "@/lib/bot-state";
import { GrokBotFace } from "@/components/grok-bot/GrokBotFace";

const MARQUEE_ITEMS = [
  "Full-Stack Systems",
  "Three.js & GLSL Shaders",
  "AppSec & Pentesting",
  "Next.js 16 + Laravel 13",
  "Multimodal AI Apps",
  "GSAP Scroll Choreography",
  "SMK Informatika Fithrah Insani",
  "Cimahi, Indonesia",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const [heroBotHappy, setHeroBotHappy] = useState(false);

  const botState = useSyncExternalStore(
    subscribeGrokBot,
    getGrokBotSnapshot,
    getGrokBotSnapshot,
  );
  const botMeta = getBotShapeMeta(botState.shape);

  // Live cursor coordinate telemetry updated directly on DOM (zero React re-renders!)
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!coordsRef.current) return;
      const x = String(Math.round(event.clientX)).padStart(4, "0");
      const y = String(Math.round(event.clientY)).padStart(4, "0");
      coordsRef.current.textContent = `X:${x}  Y:${y}`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-reveal]", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          clearProps: "transform,opacity",
        });

        const attachMagnet = (el: HTMLElement | null) => {
          if (!el) return () => {};
          const xTo = gsap.quickTo(el, "x", {
            duration: 0.42,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.42,
            ease: "power3.out",
          });

          const onPointerMove = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const dx = (event.clientX - rect.left - rect.width / 2) * 0.24;
            const dy = (event.clientY - rect.top - rect.height / 2) * 0.24;
            xTo(dx);
            yTo(dy);
          };

          const onPointerLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onPointerMove);
          el.addEventListener("pointerleave", onPointerLeave);
          return () => {
            el.removeEventListener("pointermove", onPointerMove);
            el.removeEventListener("pointerleave", onPointerLeave);
          };
        };

        const detachPrimary = attachMagnet(primaryBtnRef.current);
        const detachSecondary = attachMagnet(secondaryBtnRef.current);

        return () => {
          detachPrimary();
          detachSecondary();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleShuffle = () => {
    randomizeGrokBotShape();
    triggerMonolithPulse(1);
    setHeroBotHappy(true);
    window.setTimeout(() => setHeroBotHappy(false), 1400);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between pt-28"
    >
      <div className="mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <div
            data-hero-reveal
            className="surface-panel mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm text-[var(--ink-secondary)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-amber)] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-amber)]" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <p
            data-hero-reveal
            className="mb-3 text-base font-medium text-[var(--ink-secondary)] sm:text-lg"
          >
            {profile.fullName} — {profile.program}, {profile.school}
          </p>

          <h1
            data-hero-reveal
            className="font-display max-w-[16ch] text-[clamp(2.65rem,6.2vw,5.25rem)] font-extrabold leading-[1.01] tracking-tight text-[var(--ink-primary)]"
          >
            Building secure web systems &amp;{" "}
            <span className="font-editorial hero-gradient-text font-normal italic">
              tactile 3D interfaces.
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
          >
            {profile.heroSubcopy}
          </p>

          <div
            data-hero-reveal
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              ref={primaryBtnRef}
              href="#work"
              onMouseEnter={() =>
                setGrokBotReaction("excited", "Let's check out Malik's builds!")
              }
              onMouseLeave={() => setGrokBotReaction("idle", null)}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-cobalt)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_38px_rgba(79,139,255,0.34)] transition-all duration-200 hover:brightness-110"
            >
              <span>Explore selected work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              ref={secondaryBtnRef}
              href="#contact"
              onMouseEnter={() =>
                setGrokBotReaction("happy", "Open for collabs & internships!")
              }
              onMouseLeave={() => setGrokBotReaction("idle", null)}
              className="surface-panel inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-cobalt)]"
            >
              Start a conversation
            </a>
          </div>

          <div
            data-hero-reveal
            className="mt-10 grid max-w-xl grid-cols-3 gap-3.5 sm:gap-5"
          >
            <div className="surface-panel rounded-2xl p-4 transition-colors hover:border-[var(--accent-cobalt)]">
              <p className="font-mono-telemetry text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                13
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Shipped builds &amp; labs
              </p>
            </div>
            <div className="surface-panel rounded-2xl p-4 transition-colors hover:border-[var(--accent-cobalt)]">
              <p className="font-mono-telemetry text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                11
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Verified certificates
              </p>
            </div>
            <div className="surface-panel rounded-2xl p-4 transition-colors hover:border-[var(--accent-amber)]">
              <p className="font-mono-telemetry text-xl font-semibold text-[var(--accent-amber)] sm:text-2xl">
                46/46
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                PKL tests passing
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Spatial HUD + Grok Bot Companion Stage */}
        <div
          data-hero-reveal
          className="flex flex-col justify-between gap-4 lg:col-span-5 lg:min-h-[470px]"
        >
          {/* Top Spatial Telemetry Strip */}
          <div className="flex items-center justify-between gap-3">
            <span className="surface-panel font-mono-telemetry inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] text-[var(--ink-secondary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: botMeta.accent }}
              />
              WEBGL MONOLITH · LIVE
            </span>
            <span
              ref={coordsRef}
              className="surface-panel font-mono-telemetry rounded-xl px-3 py-1.5 text-[11px] text-[var(--ink-muted)]"
            >
              X:0000 Y:0000
            </span>
          </div>

          {/* Open viewing window for the 3D Optical Monolith with corner ticks */}
          <div className="relative hidden min-h-[210px] flex-1 lg:block">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[var(--accent-cobalt)]/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[var(--accent-cobalt)]/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[var(--accent-amber)]/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[var(--accent-amber)]/45"
            />
          </div>

          {/* Interactive Grok Bot Live Companion Card */}
          <div className="surface-panel-strong rounded-3xl p-4 sm:p-5">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleShuffle}
                aria-label="Poke or shuffle Grok Bot companion"
                className="shrink-0 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                <GrokBotFace
                  shape={botState.shape}
                  mood={heroBotHappy ? "happy" : "idle"}
                  size={84}
                  trackCursor
                />
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display truncate text-base font-bold text-[var(--ink-primary)]">
                    {botMeta.label}
                  </p>
                  <span className="font-mono-telemetry rounded-md bg-[var(--accent-cobalt-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-cobalt)]">
                    EYES ON CURSOR
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Move your cursor anywhere — I watch you explore and react to
                  every project.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShuffle}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-cobalt-soft)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-cobalt)] hover:text-white"
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Random shape</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerMonolithPulse(1.15)}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--ink-primary)]"
                  >
                    <Sparkles
                      className="h-3.5 w-3.5 text-[var(--accent-amber)]"
                      aria-hidden="true"
                    />
                    <span>Pulse 3D</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => replayGrokPreloader()}
                    aria-label="Replay Grok Bot searching intro"
                    title="Replay intro"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-primary)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Kinetic Infinite Marquee Ribbon */}
      <div className="w-full overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-3.5 backdrop-blur-md">
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8 text-sm font-medium tracking-tight text-[var(--ink-secondary)]"
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
