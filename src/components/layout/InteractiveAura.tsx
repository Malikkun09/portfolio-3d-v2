"use client";

import { useEffect, useRef } from "react";

export function InteractiveAura() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let tx = window.innerWidth * 0.65;
    let ty = window.innerHeight * 0.35;
    let cx = tx;
    let cy = ty;

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.setProperty("--mx", `${cx.toFixed(1)}px`);
        glowRef.current.style.setProperty("--my", `${cy.toFixed(1)}px`);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={
        {
          "--mx": "68vw",
          "--my": "36vh",
        } as React.CSSProperties
      }
    >
      {/* Architectural micro dot-grid revealed softly around cursor */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(var(--grid-dot) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage:
            "radial-gradient(480px circle at var(--mx) var(--my), black 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(480px circle at var(--mx) var(--my), black 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
        }}
      />

      {/* Pointer-following optical cobalt aura */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx) var(--my), var(--cursor-aura), transparent 72%)",
        }}
      />
    </div>
  );
}
