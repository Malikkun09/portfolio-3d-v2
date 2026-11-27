"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  getBotShapeMeta,
  type GrokBotMood,
  type GrokBotShape,
} from "@/lib/bot-state";

interface GrokBotFaceProps {
  shape: GrokBotShape;
  mood: GrokBotMood;
  size?: number;
  trackCursor?: boolean;
  accentOverride?: string | null;
  className?: string;
}

export function GrokBotFace({
  shape,
  mood,
  size = 96,
  trackCursor = true,
  accentOverride = null,
  className = "",
}: GrokBotFaceProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const faceGroupRef = useRef<SVGGElement>(null);
  const pupilLeftRef = useRef<SVGGElement>(null);
  const pupilRightRef = useRef<SVGGElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [blinking, setBlinking] = useState(false);

  const meta = getBotShapeMeta(shape);
  const accent = accentOverride ?? meta.accent;

  // Natural organic blinking loop (paused during moods with closed/arc eyes)
  useEffect(() => {
    if (mood === "happy" || mood === "sleepy" || mood === "dizzy") {
      return;
    }

    let timeoutId = 0;
    let closeId = 0;
    let active = true;

    const scheduleBlink = () => {
      const wait = 2100 + Math.random() * 2900;
      timeoutId = window.setTimeout(() => {
        if (!active) return;
        setBlinking(true);
        closeId = window.setTimeout(() => {
          if (!active) return;
          setBlinking(false);
          scheduleBlink();
        }, 135);
      }, wait);
    };

    scheduleBlink();
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      window.clearTimeout(closeId);
    };
  }, [mood]);

  // Smooth 60fps cursor tracking + searching scan motion (zero React re-renders!)
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    const startTime = performance.now();

    const updateTargetFromPoint = (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      const maxDist = Math.max(260, Math.min(window.innerWidth, 680));
      const strength = Math.min(1, dist / maxDist);
      const angle = Math.atan2(dy, dx);
      targetX = Math.cos(angle) * strength;
      targetY = Math.sin(angle) * strength;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!trackCursor) return;
      updateTargetFromPoint(event.clientX, event.clientY);
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!trackCursor) return;
      const touch = event.touches[0];
      if (!touch) return;
      updateTargetFromPoint(touch.clientX, touch.clientY);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    const tick = (now: number) => {
      const t = (now - startTime) / 1000;

      let desiredX = targetX;
      let desiredY = targetY;

      if (mood === "searching") {
        // Active searching sweep: eyes dart curiously left, right, up, down
        desiredX = Math.sin(t * 3.1) * 0.92;
        desiredY = Math.sin(t * 6.2) * 0.28 - 0.12;
      } else if (mood === "sleepy") {
        desiredX = Math.sin(t * 0.7) * 0.15;
        desiredY = 0.45;
      } else if (mood === "happy") {
        desiredX = targetX * 0.35;
        desiredY = -0.18 + Math.sin(t * 8) * 0.08;
      }

      currentX += (desiredX - currentX) * 0.14;
      currentY += (desiredY - currentY) * 0.14;

      const eyeShiftX = currentX * 7.2;
      const eyeShiftY = currentY * 5.2;
      const faceShiftX = currentX * 3.6;
      const faceShiftY = currentY * 2.6;

      if (faceGroupRef.current) {
        faceGroupRef.current.setAttribute(
          "transform",
          `translate(${faceShiftX.toFixed(2)} ${faceShiftY.toFixed(2)})`,
        );
      }
      if (pupilLeftRef.current) {
        pupilLeftRef.current.setAttribute(
          "transform",
          `translate(${eyeShiftX.toFixed(2)} ${eyeShiftY.toFixed(2)})`,
        );
      }
      if (pupilRightRef.current) {
        pupilRightRef.current.setAttribute(
          "transform",
          `translate(${eyeShiftX.toFixed(2)} ${eyeShiftY.toFixed(2)})`,
        );
      }
      if (shellRef.current) {
        const tiltY = currentX * 11;
        const tiltX = -currentY * 9;
        const bob =
          mood === "happy"
            ? Math.sin(t * 9.5) * -4.5
            : mood === "searching"
              ? Math.sin(t * 4.2) * -2.2
              : Math.sin(t * 2.2) * -2.0;
        const squashX = mood === "happy" ? 1 + Math.sin(t * 9.5) * 0.04 : 1;
        const squashY = mood === "happy" ? 1 - Math.sin(t * 9.5) * 0.04 : 1;
        shellRef.current.style.transform = `perspective(420px) translateY(${bob.toFixed(2)}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(${squashX.toFixed(3)}, ${squashY.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [mood, trackCursor]);

  const shellGradId = `grok-shell-${uid}`;
  const visorGradId = `grok-visor-${uid}`;
  const glowFilterId = `grok-glow-${uid}`;

  const renderSilhouette = () => {
    switch (shape) {
      case "hex-core":
        return (
          <>
            <polygon
              points="34,14 86,14 106,36 106,84 86,106 34,106 14,84 14,36"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <polygon
              points="39,27 81,27 94,41 94,79 81,93 39,93 26,79 26,41"
              fill={`url(#${visorGradId})`}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.2"
            />
            {/* Top sensor bar */}
            <rect
              x="47"
              y="18.5"
              width="26"
              height="3.5"
              rx="1.75"
              fill={accent}
              opacity="0.85"
            />
          </>
        );

      case "orb-halo":
        return (
          <>
            {/* Tilted orbital halo ring */}
            <ellipse
              cx="60"
              cy="60"
              rx="54"
              ry="18"
              transform="rotate(-18 60 60)"
              fill="none"
              stroke={accent}
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0.65"
            />
            <circle
              cx="60"
              cy="60"
              r="44"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
            />
            <circle
              cx="60"
              cy="61"
              r="34"
              fill={`url(#${visorGradId})`}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.2"
            />
          </>
        );

      case "cat-bot":
        return (
          <>
            {/* Twin rounded cyber-cat ears */}
            <path
              d="M27 42 L24 16 Q24 11 29 14 L49 27 Z"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M93 42 L96 16 Q96 11 91 14 L71 27 Z"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M31 35 L29.5 21 L42 29 Z" fill={accent} opacity="0.55" />
            <path d="M89 35 L90.5 21 L78 29 Z" fill={accent} opacity="0.55" />
            <rect
              x="16"
              y="26"
              width="88"
              height="80"
              rx="34"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
            />
            <rect
              x="25"
              y="36"
              width="70"
              height="60"
              rx="24"
              fill={`url(#${visorGradId})`}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.2"
            />
          </>
        );

      case "capsule-visor":
        return (
          <>
            {/* Side audio pods */}
            <rect
              x="6"
              y="46"
              width="10"
              height="28"
              rx="5"
              fill={accent}
              opacity="0.82"
            />
            <rect
              x="104"
              y="46"
              width="10"
              height="28"
              rx="5"
              fill={accent}
              opacity="0.82"
            />
            <rect
              x="13"
              y="22"
              width="94"
              height="76"
              rx="36"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
            />
            <rect
              x="22"
              y="32"
              width="76"
              height="56"
              rx="26"
              fill={`url(#${visorGradId})`}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.2"
            />
          </>
        );

      case "diamond-prism":
        return (
          <>
            <path
              d="M60 8 L108 52 Q113 60 108 68 L60 112 L12 68 Q7 60 12 52 Z"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <rect
              x="27"
              y="33"
              width="66"
              height="54"
              rx="20"
              fill={`url(#${visorGradId})`}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.2"
            />
          </>
        );

      case "squircle":
      default:
        return (
          <>
            {/* Tiny Grok antenna */}
            <line
              x1="60"
              y1="10"
              x2="60"
              y2="21"
              stroke={accent}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="60" cy="8.5" r="4" fill={accent} />
            <rect
              x="16"
              y="20"
              width="88"
              height="84"
              rx="32"
              fill={`url(#${shellGradId})`}
              stroke={accent}
              strokeWidth="2.4"
            />
            <rect
              x="25"
              y="30"
              width="70"
              height="64"
              rx="24"
              fill={`url(#${visorGradId})`}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.2"
            />
          </>
        );
    }
  };

  const renderEyesAndMouth = () => {
    const eyeFill = "#F8FAFC";
    const eyeY = 58;

    // 1. Happy celebratory eyes (^ ^) + smile + rosy blush + sparkles
    if (mood === "happy") {
      return (
        <>
          {/* Rosy glowing cheeks */}
          <ellipse cx="36" cy="70" rx="6" ry="3.2" fill="#F5A524" opacity="0.45" />
          <ellipse cx="84" cy="70" rx="6" ry="3.2" fill="#F5A524" opacity="0.45" />

          {/* Happy arched eyes */}
          <g ref={pupilLeftRef}>
            <path
              d="M36 60 Q45 48 54 60"
              fill="none"
              stroke={eyeFill}
              strokeWidth="5.2"
              strokeLinecap="round"
              filter={`url(#${glowFilterId})`}
            />
          </g>
          <g ref={pupilRightRef}>
            <path
              d="M66 60 Q75 48 84 60"
              fill="none"
              stroke={eyeFill}
              strokeWidth="5.2"
              strokeLinecap="round"
              filter={`url(#${glowFilterId})`}
            />
          </g>

          {/* Joyful open smile */}
          <path
            d="M49 71 Q60 83 71 71"
            fill="none"
            stroke={accent}
            strokeWidth="3.6"
            strokeLinecap="round"
          />

          {/* Celebratory mini sparkles */}
          <path
            d="M22 25 L24 30 L29 32 L24 34 L22 39 L20 34 L15 32 L20 30 Z"
            fill="#F5A524"
            className="animate-pulse"
          />
          <path
            d="M98 24 L100 28 L104 30 L100 32 L98 36 L96 32 L92 30 L96 28 Z"
            fill={accent}
            className="animate-pulse"
          />
        </>
      );
    }

    // 2. Dizzy eyes (fast scroll reaction)
    if (mood === "dizzy") {
      return (
        <>
          <g ref={pupilLeftRef}>
            <circle
              cx="45"
              cy={eyeY}
              r="7.5"
              fill="none"
              stroke={eyeFill}
              strokeWidth="3.2"
              strokeDasharray="10 4"
            />
            <circle cx="45" cy={eyeY} r="2.6" fill={accent} />
          </g>
          <g ref={pupilRightRef}>
            <circle
              cx="75"
              cy={eyeY}
              r="7.5"
              fill="none"
              stroke={eyeFill}
              strokeWidth="3.2"
              strokeDasharray="10 4"
            />
            <circle cx="75" cy={eyeY} r="2.6" fill={accent} />
          </g>
          <path
            d="M50 75 Q55 71 60 75 Q65 79 70 75"
            fill="none"
            stroke="#F5A524"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      );
    }

    // 3. Sleepy eyes (idle too long)
    if (mood === "sleepy") {
      return (
        <>
          <g ref={pupilLeftRef}>
            <path
              d="M38 60 Q45 64 52 60"
              fill="none"
              stroke={eyeFill}
              strokeWidth="4.2"
              strokeLinecap="round"
              opacity="0.82"
            />
          </g>
          <g ref={pupilRightRef}>
            <path
              d="M68 60 Q75 64 82 60"
              fill="none"
              stroke={eyeFill}
              strokeWidth="4.2"
              strokeLinecap="round"
              opacity="0.82"
            />
          </g>
          <circle cx="60" cy="74" r="3.2" fill={accent} opacity="0.7" />
          <text
            x="88"
            y="36"
            fill="#F5A524"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            className="animate-pulse"
          >
            zZ
          </text>
        </>
      );
    }

    // 4. Blink frame
    if (blinking) {
      return (
        <>
          <line
            x1="37"
            y1={eyeY}
            x2="53"
            y2={eyeY}
            stroke={eyeFill}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line
            x1="67"
            y1={eyeY}
            x2="83"
            y2={eyeY}
            stroke={eyeFill}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M53 74 Q60 77 67 74"
            fill="none"
            stroke={accent}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </>
      );
    }

    // 5. Wink expression
    if (mood === "wink") {
      return (
        <>
          <g ref={pupilLeftRef}>
            <rect
              x="38"
              y={eyeY - 9}
              width="13"
              height="18"
              rx="6.5"
              fill={eyeFill}
              filter={`url(#${glowFilterId})`}
            />
            <circle cx="42.5" cy={eyeY - 4} r="2.2" fill={accent} />
          </g>
          <g ref={pupilRightRef}>
            <path
              d="M67 59 Q75 51 83 59"
              fill="none"
              stroke={eyeFill}
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </g>
          <path
            d="M50 72 Q60 80 70 72"
            fill="none"
            stroke={accent}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      );
    }

    // 6. Searching / Excited / Curious / Idle cursor-tracking pill eyes
    const eyeHeight =
      mood === "searching" ? 13 : mood === "excited" ? 21 : 18;
    const eyeWidth =
      mood === "searching" ? 14 : mood === "excited" ? 15 : 13;

    return (
      <>
        {/* Searching scanner pulse line */}
        {mood === "searching" && (
          <rect
            x="28"
            y="43"
            width="64"
            height="2.2"
            rx="1.1"
            fill={accent}
            opacity="0.55"
            className="animate-pulse"
          />
        )}

        <g ref={pupilLeftRef}>
          <rect
            x={45 - eyeWidth / 2}
            y={eyeY - eyeHeight / 2}
            width={eyeWidth}
            height={eyeHeight}
            rx={eyeWidth / 2}
            fill={eyeFill}
            filter={`url(#${glowFilterId})`}
          />
          {/* Specular glint */}
          <circle
            cx={45 - eyeWidth * 0.16}
            cy={eyeY - eyeHeight * 0.22}
            r={mood === "excited" ? 2.8 : 2.1}
            fill={accent}
          />
          {mood === "searching" && (
            <line
              x1="36"
              y1={eyeY - 11}
              x2="53"
              y2={eyeY - 9}
              stroke={accent}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}
        </g>

        <g ref={pupilRightRef}>
          <rect
            x={75 - eyeWidth / 2}
            y={eyeY - eyeHeight / 2}
            width={eyeWidth}
            height={eyeHeight}
            rx={eyeWidth / 2}
            fill={eyeFill}
            filter={`url(#${glowFilterId})`}
          />
          <circle
            cx={75 - eyeWidth * 0.16}
            cy={eyeY - eyeHeight * 0.22}
            r={mood === "excited" ? 2.8 : 2.1}
            fill={accent}
          />
          {mood === "searching" && (
            <line
              x1="67"
              y1={eyeY - 9}
              x2="84"
              y2={eyeY - 11}
              stroke={accent}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Mouth per active mood */}
        {mood === "searching" ? (
          <g fill={accent}>
            <circle cx="52" cy="75" r="2.2" className="animate-bounce" />
            <circle
              cx="60"
              cy="75"
              r="2.2"
              className="animate-bounce"
              style={{ animationDelay: "120ms" }}
            />
            <circle
              cx="68"
              cy="75"
              r="2.2"
              className="animate-bounce"
              style={{ animationDelay: "240ms" }}
            />
          </g>
        ) : mood === "excited" ? (
          <path
            d="M50 72 Q60 83 70 72"
            fill="none"
            stroke="#F5A524"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        ) : mood === "curious" ? (
          <ellipse
            cx="60"
            cy="75"
            rx="4.2"
            ry="3.4"
            fill="none"
            stroke={accent}
            strokeWidth="2.8"
          />
        ) : (
          <path
            d="M52 74 Q60 79 68 74"
            fill="none"
            stroke={accent}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
      </>
    );
  };

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex select-none items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ambient aura behind bot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-full blur-xl transition-colors duration-300"
        style={{
          background:
            mood === "happy"
              ? "radial-gradient(circle, rgba(245,165,36,0.52) 0%, transparent 72%)"
              : `radial-gradient(circle, ${meta.glow} 0%, transparent 72%)`,
        }}
      />

      {/* Searching radar ring */}
      {mood === "searching" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full border border-dashed opacity-55"
          style={{
            borderColor: accent,
            animation: "spin 7s linear infinite",
          }}
        />
      )}

      <div
        ref={shellRef}
        className="relative h-full w-full will-change-transform"
      >
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full overflow-visible drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
          role="img"
          aria-label={`${meta.label} animated bot currently feeling ${mood}`}
        >
          <defs>
            <linearGradient id={shellGradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#090D16" />
            </linearGradient>
            <linearGradient id={visorGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B1324" />
              <stop offset="100%" stopColor="#050810" />
            </linearGradient>
            <filter
              id={glowFilterId}
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
            >
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {renderSilhouette()}

          {/* Subtle visor glass reflection highlight */}
          <path
            d="M34 39 Q60 32 86 39"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          <g ref={faceGroupRef}>{renderEyesAndMouth()}</g>
        </svg>
      </div>
    </div>
  );
}
