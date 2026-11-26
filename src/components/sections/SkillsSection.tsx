"use client";

import { useState } from "react";
import { skillGroups, type SkillGroupId } from "@/data/skills";

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<SkillGroupId | "all">("all");
  const [focusedSkill, setFocusedSkill] = useState<{
    name: string;
    focus: string;
    group: string;
    accent: string;
  } | null>(null);

  const visibleGroups =
    activeGroup === "all"
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeGroup);

  return (
    <section
      id="skills"
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.06] text-[var(--ink-primary)]">
              Technical stack & craft matrix
            </h2>
            <p className="mt-4 max-w-[58ch] text-base text-[var(--ink-secondary)]">
              From relational Laravel and Prisma schemas to custom GLSL shaders
              and OWASP security hardening. Filter by lane or hover any node in
              the constellation.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by domain"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setActiveGroup("all")}
              className="min-h-11 cursor-pointer rounded-xl border px-4 text-sm font-medium transition-colors duration-200"
              style={{
                borderColor:
                  activeGroup === "all"
                    ? "var(--accent-cobalt)"
                    : "var(--border-hairline)",
                backgroundColor:
                  activeGroup === "all"
                    ? "var(--accent-cobalt)"
                    : "var(--bg-surface)",
                color:
                  activeGroup === "all" ? "#FFFFFF" : "var(--ink-secondary)",
              }}
            >
              All domains
            </button>
            {skillGroups.map((group) => {
              const selected = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className="min-h-11 cursor-pointer rounded-xl border px-4 text-sm font-medium transition-colors duration-200"
                  style={{
                    borderColor: selected
                      ? group.accent
                      : "var(--border-hairline)",
                    backgroundColor: selected
                      ? `${group.accent}22`
                      : "var(--bg-surface)",
                    color: selected
                      ? "var(--ink-primary)"
                      : "var(--ink-secondary)",
                  }}
                >
                  {group.title.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Constellation SVG Map */}
          <div className="surface-panel flex flex-col justify-between rounded-3xl p-5 lg:col-span-5 sm:p-6">
            <div>
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                Spatial skill constellation
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Hover or focus a node to inspect how I apply each tool in
                production.
              </p>
            </div>

            <div className="relative my-4 aspect-[4/3.4] w-full">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Interactive constellation map connecting Frontend, Backend, Cybersecurity, and Design skills"
              >
                {/* Cross-domain core link lines */}
                <line
                  x1={28}
                  y1={34}
                  x2={72}
                  y2={34}
                  stroke="var(--border-hairline)"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1={28}
                  y1={34}
                  x2={30}
                  y2={70}
                  stroke="var(--border-hairline)"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1={72}
                  y1={34}
                  x2={70}
                  y2={70}
                  stroke="var(--border-hairline)"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                />
                <line
                  x1={30}
                  y1={70}
                  x2={70}
                  y2={70}
                  stroke="var(--border-hairline)"
                  strokeWidth="0.35"
                  strokeDasharray="1.5 1.5"
                />

                {skillGroups.map((group) => {
                  const dimmed =
                    activeGroup !== "all" && activeGroup !== group.id;
                  return (
                    <g
                      key={group.id}
                      style={{
                        opacity: dimmed ? 0.18 : 1,
                        transition: "opacity 220ms ease",
                      }}
                    >
                      {group.skills.map((skill) => {
                        const rad = (skill.angle * Math.PI) / 180;
                        const sx = group.hub.x + Math.cos(rad) * skill.radius;
                        const sy = group.hub.y + Math.sin(rad) * skill.radius;
                        const isFocused = focusedSkill?.name === skill.name;

                        return (
                          <g key={skill.name}>
                            <line
                              x1={group.hub.x}
                              y1={group.hub.y}
                              x2={sx}
                              y2={sy}
                              stroke={group.accent}
                              strokeOpacity={isFocused ? 0.95 : 0.32}
                              strokeWidth={isFocused ? 0.65 : 0.35}
                            />
                            <circle
                              cx={sx}
                              cy={sy}
                              r={isFocused ? 2.4 : 1.55}
                              fill={group.accent}
                              className="cursor-pointer transition-all duration-150"
                              tabIndex={0}
                              role="button"
                              aria-label={`${skill.name}: ${skill.focus}`}
                              onMouseEnter={() =>
                                setFocusedSkill({
                                  name: skill.name,
                                  focus: skill.focus,
                                  group: group.title,
                                  accent: group.accent,
                                })
                              }
                              onFocus={() =>
                                setFocusedSkill({
                                  name: skill.name,
                                  focus: skill.focus,
                                  group: group.title,
                                  accent: group.accent,
                                })
                              }
                            />
                          </g>
                        );
                      })}

                      {/* Domain Hub Node */}
                      <circle
                        cx={group.hub.x}
                        cy={group.hub.y}
                        r={4.2}
                        fill="var(--bg-surface-solid)"
                        stroke={group.accent}
                        strokeWidth={0.9}
                        className="cursor-pointer"
                        onClick={() =>
                          setActiveGroup((prev) =>
                            prev === group.id ? "all" : group.id,
                          )
                        }
                      />
                      <text
                        x={group.hub.x}
                        y={group.hub.y + 8.5}
                        textAnchor="middle"
                        fill="var(--ink-primary)"
                        fontSize="3.2"
                        fontWeight="600"
                      >
                        {group.title.split(" ")[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/80 p-4">
              {focusedSkill ? (
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: focusedSkill.accent }}
                    />
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {focusedSkill.name}
                    </p>
                    <span className="ml-auto text-xs text-[var(--ink-muted)]">
                      {focusedSkill.group}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                    {focusedSkill.focus}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-[var(--ink-secondary)]">
                  Select a domain hub or hover any orbital node to inspect its
                  role across my projects.
                </p>
              )}
            </div>
          </div>

          {/* Semantic Scannable Skill Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="surface-panel rounded-3xl p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: group.accent }}
                  />
                  <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {group.subtitle}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <button
                        type="button"
                        onMouseEnter={() =>
                          setFocusedSkill({
                            name: skill.name,
                            focus: skill.focus,
                            group: group.title,
                            accent: group.accent,
                          })
                        }
                        onFocus={() =>
                          setFocusedSkill({
                            name: skill.name,
                            focus: skill.focus,
                            group: group.title,
                            accent: group.accent,
                          })
                        }
                        className="min-h-9 cursor-pointer rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/70 px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-cobalt)]"
                      >
                        {skill.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
