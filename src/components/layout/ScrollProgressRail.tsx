"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      const viewportMid = window.innerHeight * 0.42;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          setActiveId(CHAPTERS[i].id);
          break;
        }
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside
      aria-label="Page sections progress"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <div className="relative h-44 w-0.5 overflow-hidden rounded-full bg-[var(--border-hairline)]">
        <div
          className="h-full w-full origin-top bg-[var(--accent-cobalt)] transition-transform duration-150"
          style={{ transform: `scaleY(${Math.max(0.06, progress)})` }}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`Jump to ${chapter.label}`}
              title={chapter.label}
              className="group relative flex h-4 w-4 items-center justify-center"
            >
              <span
                className="h-1.5 w-1.5 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: isActive
                    ? "var(--accent-cobalt)"
                    : "var(--border-strong)",
                  transform: isActive ? "scale(1.6)" : "scale(1)",
                }}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
