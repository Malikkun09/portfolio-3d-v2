"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Github, Play, X } from "lucide-react";
import type { FlagshipProject } from "@/data/projects";

interface ProjectInspectorModalProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export function ProjectInspectorModal({
  project,
  onClose,
}: ProjectInspectorModalProps) {
  if (!project) return null;
  return (
    <ProjectInspectorDialog
      key={project.id}
      project={project}
      onClose={onClose}
    />
  );
}

function ProjectInspectorDialog({
  project,
  onClose,
}: {
  project: FlagshipProject;
  onClose: () => void;
}) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        setActiveMediaIdx((prev) => (prev + 1) % project.gallery.length);
      } else if (event.key === "ArrowLeft") {
        setActiveMediaIdx(
          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const activeMedia = project.gallery[activeMediaIdx] ?? project.gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="surface-panel-strong relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--ink-muted)]">
              <span className="font-mono-telemetry">{project.year}</span>
              <span aria-hidden="true">/</span>
              <span>{project.context}</span>
              {project.badge && (
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-white"
                  style={{ backgroundColor: project.accent }}
                >
                  {project.badge}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-display mt-1 truncate text-xl font-bold text-[var(--ink-primary)] sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="surface-panel inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-7">
          {/* Active media viewport */}
          <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-black/40">
            <div className="relative aspect-[16/10] w-full">
              {activeMedia?.type === "video" ? (
                <video
                  key={activeMedia.src}
                  src={activeMedia.src}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-contain bg-black"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={activeMedia?.src}
                  src={activeMedia?.src}
                  alt={activeMedia?.alt ?? project.title}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Media switcher strip */}
          {project.gallery.length > 1 && (
            <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
              {project.gallery.map((item, idx) => {
                const selected = idx === activeMediaIdx;
                return (
                  <button
                    key={`${item.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    aria-label={`View media ${idx + 1} of ${project.gallery.length}`}
                    className="relative h-16 w-26 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all"
                    style={{
                      borderColor: selected
                        ? "var(--accent-cobalt)"
                        : "var(--border-hairline)",
                      opacity: selected ? 1 : 0.68,
                    }}
                  >
                    {item.type === "video" ? (
                      <div className="flex h-full w-full items-center justify-center bg-[var(--bg-surface-solid)] text-xs font-medium text-[var(--ink-primary)]">
                        <Play className="mr-1 h-3.5 w-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
                        Demo
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Narrative & Engineering Highlights */}
          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-base font-medium text-[var(--ink-primary)]">
                {project.tagline}
              </p>
              {project.description.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border-hairline)] p-5">
                <h4 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  Key engineering highlights
                </h4>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cobalt)]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-cobalt)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <span>Open live site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-panel inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
