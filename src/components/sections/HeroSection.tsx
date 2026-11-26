"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { triggerMonolithPulse } from "@/lib/scroll-state";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          clearProps: "transform,opacity",
        });

        const attachMagnet = (el: HTMLElement | null) => {
          if (!el) return () => {};
          const xTo = gsap.quickTo(el, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.45,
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

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <div
            data-hero-reveal
            className="surface-panel mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm text-[var(--ink-secondary)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-amber)] opacity-70" />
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
            className="font-display max-w-[16ch] text-[clamp(2.65rem,6.4vw,5.4rem)] font-bold leading-[1.02] tracking-tight text-[var(--ink-primary)]"
          >
            {profile.heroHeadline}
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
          >
            {profile.heroSubcopy}
          </p>

          <div
            data-hero-reveal
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              ref={primaryBtnRef}
              href="#work"
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-cobalt)] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(79,139,255,0.28)] transition-opacity duration-200 hover:opacity-92"
            >
              <span>Explore selected work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              ref={secondaryBtnRef}
              href="#contact"
              className="surface-panel inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-cobalt)]"
            >
              Start a conversation
            </a>
          </div>

          <div
            data-hero-reveal
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[var(--border-hairline)] pt-6"
          >
            <div>
              <p className="font-mono-telemetry text-xl font-medium text-[var(--ink-primary)] sm:text-2xl">
                13
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
                Shipped projects & labs
              </p>
            </div>
            <div>
              <p className="font-mono-telemetry text-xl font-medium text-[var(--ink-primary)] sm:text-2xl">
                11
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
                Verified certificates
              </p>
            </div>
            <div>
              <p className="font-mono-telemetry text-xl font-medium text-[var(--ink-primary)] sm:text-2xl">
                46/46
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
                PKL regression tests green
              </p>
            </div>
          </div>
        </div>

        {/* Right spatial framing cue for the persistent 3D Optical Monolith */}
        <div className="flex flex-col items-start justify-end lg:col-span-5 lg:items-end lg:self-end">
          <button
            type="button"
            onClick={() => triggerMonolithPulse(1)}
            data-hero-reveal
            className="surface-panel group inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-primary)]"
          >
            <Sparkles
              className="h-4 w-4 text-[var(--accent-cobalt)] transition-transform duration-300 group-hover:rotate-12"
              aria-hidden="true"
            />
            <span>
              Interactive 3D monolith — move cursor or click to pulse refraction
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
