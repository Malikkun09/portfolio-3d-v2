"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { scrollSceneState } from "@/lib/scroll-state";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ({ progress, velocity }) => {
        scrollSceneState.progress = progress;
        scrollSceneState.velocity = Math.max(-4, Math.min(4, velocity * 0.08));
        ScrollTrigger.update();
      });

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const onNativeScroll = () => {
      if (lenis) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollSceneState.progress = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll),
      );
      scrollSceneState.velocity = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -(event.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      scrollSceneState.pointerX = nx;
      scrollSceneState.pointerY = ny;
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      scrollSceneState.pointerX =
        (touch.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      scrollSceneState.pointerY =
        -(touch.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    const sectionConfigs: {
      id: string;
      blur: "sharp" | "soft" | "deep";
    }[] = [
      { id: "hero", blur: "sharp" },
      { id: "about", blur: "soft" },
      { id: "work", blur: "deep" },
      { id: "skills", blur: "deep" },
      { id: "journey", blur: "soft" },
      { id: "certificates", blur: "deep" },
      { id: "contact", blur: "sharp" },
    ];

    const applyChapter = (idx: number) => {
      scrollSceneState.activeChapter = idx;
      const blurMode = sectionConfigs[idx]?.blur ?? "sharp";
      document.documentElement.dataset.sceneBlur = blurMode;
    };

    applyChapter(0);

    const triggers = sectionConfigs
      .map((cfg, idx) => {
        const el = document.getElementById(cfg.id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => applyChapter(idx),
          onEnterBack: () => applyChapter(idx),
        });
      })
      .filter(Boolean);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", handleResize);
      triggers.forEach((t) => t?.kill());
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
