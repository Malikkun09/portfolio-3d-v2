"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journeyMilestones } from "@/data/journey";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!railFillRef.current) return;
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-journey-track]",
              start: "top 72%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.06] text-[var(--ink-primary)]">
            Journey from 2024 to 2026
          </h2>
          <p className="mt-4 text-base text-[var(--ink-secondary)]">
            How classroom PPLG foundations evolved into security-audited PKL
            systems, national coding camp capstones, and AI-native web
            products.
          </p>
        </div>

        <div data-journey-track className="relative mt-14 pl-8 sm:pl-12">
          {/* Vertical Progress Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-[var(--border-hairline)] sm:left-4"
          >
            <div
              ref={railFillRef}
              className="h-full w-full origin-top bg-[var(--accent-cobalt)]"
            />
          </div>

          <ol className="space-y-8">
            {journeyMilestones.map((milestone) => (
              <li key={milestone.step} className="relative">
                {/* Milestone node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent-cobalt)] bg-[var(--bg-canvas)] sm:-left-[41px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-cobalt)]" />
                </span>

                <article className="surface-panel rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-telemetry rounded-lg bg-[var(--accent-cobalt-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-cobalt)]">
                      {milestone.period}
                    </span>
                    <span className="font-mono-telemetry text-xs text-[var(--ink-muted)]">
                      Milestone {milestone.step}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                    {milestone.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-amber)]">
                    {milestone.organization}
                  </p>

                  <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {milestone.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--ink-primary)]">
                    {milestone.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cobalt)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
