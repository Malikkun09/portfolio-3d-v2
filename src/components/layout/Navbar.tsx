"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { usePortfolioTheme } from "@/providers/ThemeProvider";

function useJakartaTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTime(`${formatted} WIB`);
      } catch {
        setTime("WIB");
      }
    };
    format();
    const id = window.setInterval(format, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Navbar() {
  const { theme, toggleTheme } = usePortfolioTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const jakartaTime = useJakartaTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
      <div
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6"
        style={{
          backgroundColor: scrolled ? "var(--glass-backdrop)" : "transparent",
          border: scrolled
            ? "1px solid var(--border-hairline)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
        }}
      >
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            className="font-display inline-flex min-h-11 items-center text-lg font-bold tracking-tight text-[var(--ink-primary)] transition-opacity hover:opacity-80"
          >
            {profile.brand}
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block h-2 w-2 rounded-full bg-[var(--accent-cobalt)]"
            />
          </a>
          {jakartaTime && (
            <span className="font-mono-telemetry hidden items-center gap-2 text-xs text-[var(--ink-muted)] sm:inline-flex">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]"
              />
              Cimahi {jakartaTime}
            </span>
          )}
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {profile.navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors duration-200 hover:bg-[var(--accent-cobalt-soft)] hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "obsidian"
                ? "Switch to Daylight light theme"
                : "Switch to Obsidian dark theme"
            }
            className="surface-panel inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-cobalt)]"
          >
            {theme === "obsidian" ? (
              <>
                <Sun className="h-4 w-4 text-[var(--accent-amber)]" aria-hidden="true" />
                <span className="hidden lg:inline">Daylight</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[var(--accent-cobalt)]" aria-hidden="true" />
                <span className="hidden lg:inline">Obsidian</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="surface-panel inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[var(--ink-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="surface-panel-strong mx-auto mt-2 max-w-7xl rounded-2xl p-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {profile.navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-cobalt-soft)]"
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          {jakartaTime && (
            <p className="font-mono-telemetry mt-3 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-muted)]">
              Based in {profile.location} ({jakartaTime})
            </p>
          )}
        </nav>
      )}
    </header>
  );
}
