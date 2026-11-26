import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center">
        <p>
          © 2026 {profile.fullName}. Crafted with Next.js, Three.js &amp; GSAP.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {profile.navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="transition-colors hover:text-[var(--ink-primary)]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
