"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Eye, Film, Github } from "lucide-react";
import {
  archiveProjects,
  flagshipProjects,
  type FlagshipProject,
} from "@/data/projects";
import { setSceneAccent } from "@/lib/scroll-state";
import { clearGrokBotReaction, setGrokBotReaction } from "@/lib/bot-state";
import { ProjectInspectorModal } from "@/components/projects/ProjectInspectorModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pinEl = pinStageRef.current;
          const viewportEl = viewportRef.current;
          const trackEl = trackRef.current;
          if (!pinEl || !viewportEl || !trackEl) return;

          const getDistance = () =>
            Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

          gsap.to(trackEl, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pinEl,
              pin: true,
              scrub: 0.85,
              start: "top top",
              end: () => `+=${Math.max(1000, getDistance() * 1.1)}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
                }
                if (progressLabelRef.current) {
                  const activeIndex = Math.min(
                    flagshipProjects.length,
                    Math.max(
                      1,
                      Math.round(
                        self.progress * (flagshipProjects.length - 1),
                      ) + 1,
                    ),
                  );
                  progressLabelRef.current.textContent = `${String(activeIndex).padStart(2, "0")} / ${String(flagshipProjects.length).padStart(2, "0")}`;
                }
              },
            },
          });
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleCardPointerMove = (
    event: React.PointerEvent<HTMLElement>,
  ) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    card.style.setProperty("--cx", `${x.toFixed(1)}px`);
    card.style.setProperty("--cy", `${y.toFixed(1)}px`);
    card.style.transform = `perspective(900px) rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 5.5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardPointerLeave = (
    event: React.PointerEvent<HTMLElement>,
    projectId: string,
  ) => {
    const card = event.currentTarget;
    card.style.transform = "";
    setSceneAccent(null);
    clearGrokBotReaction();
    setHoveredVideoId((prev) => (prev === projectId ? null : prev));
  };

  return (
    <section id="work" ref={sectionRef} className="relative py-16 lg:py-0">
      {/* Full-viewport vertically-centered pinned showcase on desktop, aligned 100% with max-w-7xl */}
      <div
        ref={pinStageRef}
        className="flex flex-col justify-center lg:min-h-[100svh] lg:pb-10 lg:pt-24"
      >
        {/* Aligned Header + Live Horizontal Progress Bar */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-bold leading-[1.05] text-[var(--ink-primary)]">
                Selected work
              </h2>
              <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Production builds, security-audited systems, AI applications,
                and visual playgrounds shipped between 2025 and 2026. Hover for
                live previews or open any card for full galleries and
                walkthroughs.
              </p>
            </div>

            {/* Desktop horizontal scroll progress indicator */}
            <div className="hidden w-56 shrink-0 flex-col items-end gap-2 lg:flex">
              <div className="flex w-full items-center justify-between font-mono-telemetry text-xs text-[var(--ink-muted)]">
                <span>SCROLL GALLERY</span>
                <span
                  ref={progressLabelRef}
                  className="font-semibold text-[var(--ink-primary)]"
                >
                  01 / {String(flagshipProjects.length).padStart(2, "0")}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left rounded-full bg-[var(--accent-cobalt)]"
                  style={{ transform: "scaleX(0.08)" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal track viewport aligned flush with max-w-7xl page edges */}
        <div
          ref={viewportRef}
          className="mt-8 w-full overflow-hidden px-5 sm:px-8 lg:mt-10 lg:px-0"
        >
          <div
            ref={trackRef}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:items-stretch lg:gap-7 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pr-[max(3rem,calc((100vw-80rem)/2+3rem))]"
          >
            {flagshipProjects.map((project, idx) => {
              const isVideoActive =
                Boolean(project.videoPreview) && hoveredVideoId === project.id;
              const indexLabel = `${String(idx + 1).padStart(2, "0")} / ${String(flagshipProjects.length).padStart(2, "0")}`;

              return (
                <article
                  key={project.id}
                  onPointerMove={handleCardPointerMove}
                  onMouseEnter={() => {
                    setSceneAccent(project.accent);
                    setGrokBotReaction(
                      "excited",
                      `Ooh! ${project.title}`,
                      project.accent,
                    );
                    if (project.videoPreview) setHoveredVideoId(project.id);
                  }}
                  onPointerLeave={(event) =>
                    handleCardPointerLeave(event, project.id)
                  }
                  className="surface-panel tilt-card group flex flex-col overflow-hidden rounded-3xl hover:border-[var(--border-strong)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.38)] lg:w-[420px] lg:shrink-0 xl:w-[460px]"
                >
                  {/* Media Frame */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(project);
                      setGrokBotReaction(
                        "happy",
                        `Inspecting ${project.title}!`,
                        project.accent,
                      );
                    }}
                    aria-label={`Inspect ${project.title} gallery and details`}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[var(--bg-surface-solid)] text-left"
                  >
                    {isVideoActive && project.videoPreview ? (
                      <video
                        src={project.videoPreview}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.cover}
                        alt={`${project.title} preview`}
                        loading={idx < 3 ? "eager" : "lazy"}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    )}

                    {/* Top overlay meta */}
                    <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="font-mono-telemetry rounded-lg bg-black/70 px-2.5 py-1 text-xs text-white backdrop-blur-md">
                        {indexLabel} · {project.context}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {project.videoPreview && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
                            <Film
                              className="h-3.5 w-3.5 text-[var(--accent-amber)]"
                              aria-hidden="true"
                            />
                            Video
                          </span>
                        )}
                        {project.badge && (
                          <span
                            className="rounded-lg px-2.5 py-1 text-xs font-semibold text-white"
                            style={{ backgroundColor: project.accent }}
                          >
                            {project.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subtle bottom accent line */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ backgroundColor: project.accent }}
                    />
                  </button>

                  {/* Card Copy */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.tagline}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--border-hairline)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-cobalt-soft)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-cobalt)] hover:text-white"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Case study</span>
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live website`}
                          className="surface-panel inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source on GitHub`}
                          className="surface-panel inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lab & Archive Index */}
      <div className="mx-auto mt-16 max-w-7xl px-5 pb-12 sm:px-8 lg:mt-10 lg:px-12 lg:pb-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Lab &amp; utility archive
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Earlier backend services, realtime tools, and school web systems.
            </p>
          </div>
        </div>

        <div className="surface-panel divide-y divide-[var(--border-hairline)] overflow-hidden rounded-3xl">
          {archiveProjects.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() =>
                setGrokBotReaction("curious", `Lab build: ${item.title}`)
              }
              onMouseLeave={() => clearGrokBotReaction()}
              className="grid grid-cols-1 items-center gap-4 p-5 transition-colors duration-200 hover:bg-[var(--accent-cobalt-soft)]/40 md:grid-cols-12 sm:px-6"
            >
              <div className="flex items-center gap-4 md:col-span-5">
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} thumbnail`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {item.title}
                  </p>
                  <p className="font-mono-telemetry mt-0.5 text-xs text-[var(--ink-muted)]">
                    {item.year} / {item.category}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] md:col-span-4">
                {item.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] px-3 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-primary)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Repo</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => {
          setSelectedProject(null);
          clearGrokBotReaction();
        }}
      />
    </section>
  );
}
