"use client";

import { useState } from "react";
import { buildWorkflow, capabilities, profile } from "@/data/profile";

type PortraitMode = "default" | "hover" | "pressed";

export function AboutCraftSection() {
  const [portraitMode, setPortraitMode] = useState<PortraitMode>("default");
  const [activeTab, setActiveTab] = useState<"capabilities" | "workflow">(
    "capabilities",
  );
  const [activePillarId, setActivePillarId] = useState<string>(
    capabilities[0].id,
  );

  const activePillar =
    capabilities.find((item) => item.id === activePillarId) ?? capabilities[0];

  const currentPortraitSrc = profile.portraitStates[portraitMode];

  return (
    <section
      id="about"
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Facts Column */}
          <div className="lg:col-span-5">
            <div className="surface-panel overflow-hidden rounded-3xl p-4">
              <button
                type="button"
                onMouseEnter={() => setPortraitMode("hover")}
                onMouseLeave={() => setPortraitMode("default")}
                onPointerDown={() => setPortraitMode("pressed")}
                onPointerUp={() => setPortraitMode("hover")}
                onClick={() =>
                  setPortraitMode((prev) =>
                    prev === "default"
                      ? "hover"
                      : prev === "hover"
                        ? "pressed"
                        : "default",
                  )
                }
                aria-label="Interactive portrait of Malik Fajar. Click or hold to switch portrait expression."
                className="group relative block aspect-[4/4.4] w-full cursor-pointer overflow-hidden rounded-2xl bg-[var(--bg-surface-solid)] text-left"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentPortraitSrc}
                  alt="Muhammad Malik Fajar portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4">
                  <div className="flex items-center justify-between text-xs text-white/90">
                    <span className="font-medium">{profile.displayName}</span>
                    <span className="font-mono-telemetry rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                      {portraitMode === "pressed"
                        ? "Blink state"
                        : portraitMode === "hover"
                          ? "Studio frame"
                          : "Hover or hold"}
                    </span>
                  </div>
                </div>
              </button>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {profile.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/65 p-3.5"
                  >
                    <p className="text-xs text-[var(--ink-muted)]">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                      {fact.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {fact.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Story, Capabilities & Workflow Column */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.08] text-[var(--ink-primary)]">
              Built from curiosity, hardened through real shipping.
            </h2>

            <blockquote className="font-editorial mt-6 border-l-2 border-[var(--accent-cobalt)] pl-5 text-2xl italic leading-snug text-[var(--ink-primary)] sm:text-[1.75rem]">
              “{profile.quote}”
            </blockquote>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-[66ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Interactive Capabilities vs Process Switcher */}
            <div className="surface-panel mt-10 rounded-3xl p-5 sm:p-7">
              <div
                role="tablist"
                aria-label="Capabilities and workflow"
                className="flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-4"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "capabilities"}
                  onClick={() => setActiveTab("capabilities")}
                  className="min-h-11 cursor-pointer rounded-xl px-4 text-sm font-semibold transition-colors duration-200"
                  style={{
                    backgroundColor:
                      activeTab === "capabilities"
                        ? "var(--accent-cobalt)"
                        : "transparent",
                    color:
                      activeTab === "capabilities"
                        ? "#FFFFFF"
                        : "var(--ink-secondary)",
                  }}
                >
                  What I build
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "workflow"}
                  onClick={() => setActiveTab("workflow")}
                  className="min-h-11 cursor-pointer rounded-xl px-4 text-sm font-semibold transition-colors duration-200"
                  style={{
                    backgroundColor:
                      activeTab === "workflow"
                        ? "var(--accent-cobalt)"
                        : "transparent",
                    color:
                      activeTab === "workflow"
                        ? "#FFFFFF"
                        : "var(--ink-secondary)",
                  }}
                >
                  How I ship
                </button>
              </div>

              {activeTab === "capabilities" ? (
                <div className="mt-5">
                  <div className="flex flex-wrap gap-2">
                    {capabilities.map((pillar) => {
                      const selected = pillar.id === activePillar.id;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setActivePillarId(pillar.id)}
                          className="min-h-10 cursor-pointer rounded-lg border px-3.5 text-sm font-medium transition-colors duration-200"
                          style={{
                            borderColor: selected
                              ? "var(--accent-cobalt)"
                              : "var(--border-hairline)",
                            backgroundColor: selected
                              ? "var(--accent-cobalt-soft)"
                              : "transparent",
                            color: selected
                              ? "var(--ink-primary)"
                              : "var(--ink-secondary)",
                          }}
                        >
                          {pillar.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                      {activePillar.title}
                    </h3>
                    <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {activePillar.summary}
                    </p>
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {activePillar.items.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-[var(--border-hairline)] p-4"
                        >
                          <p className="text-sm font-semibold text-[var(--ink-primary)]">
                            {item.title}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {buildWorkflow.map((step) => (
                    <li
                      key={step.phase}
                      className="rounded-2xl border border-[var(--border-hairline)] p-4"
                    >
                      <span className="font-mono-telemetry text-xs font-medium text-[var(--accent-cobalt)]">
                        Step {step.phase}
                      </span>
                      <h3 className="font-display mt-1 text-base font-bold text-[var(--ink-primary)]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
