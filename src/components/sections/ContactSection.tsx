"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MessageCircle,
} from "lucide-react";
import { profile } from "@/data/profile";
import {
  buildContactHref,
  getDecodedContact,
  type ContactKey,
} from "@/lib/secure-contact";

const DIRECT_CHANNELS: {
  key: ContactKey;
  title: string;
  subtitle: string;
  actionLabel: string;
}[] = [
  {
    key: "whatsapp",
    title: "WhatsApp",
    subtitle: "Fastest reply for internships, collaboration, or project talks",
    actionLabel: "Open WhatsApp",
  },
  {
    key: "personal",
    title: "Personal Email",
    subtitle: "Direct inbox for freelance builds and technical inquiries",
    actionLabel: "Compose email",
  },
  {
    key: "school",
    title: "Academic Email",
    subtitle: "SMK Informatika Fithrah Insani & PKL / school correspondence",
    actionLabel: "Compose email",
  },
];

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<ContactKey | null>(null);

  const handleOpen = (key: ContactKey) => {
    const href = buildContactHref(key);
    if (key === "whatsapp") {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      window.location.assign(href);
    }
  };

  const handleCopy = async (key: ContactKey) => {
    const decoded = getDecodedContact(key);
    if (!decoded) return;
    const formatted = key === "whatsapp" ? `+${decoded}` : decoded;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      handleOpen(key);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-5 pb-20 pt-24 sm:px-8 lg:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="surface-panel rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-amber)]" />
                <span>{profile.availability}</span>
              </div>

              <h2 className="font-display mt-5 text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.03] text-[var(--ink-primary)]">
                Let&apos;s build something people can actually open and use.
              </h2>

              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                Based in {profile.location}. Reach out directly for web
                engineering internships, collaborative hackathon teams, or
                focused interactive frontend & full-stack builds.
              </p>

              {/* Verified Domains */}
              <div className="mt-8">
                <p className="text-xs font-semibold text-[var(--ink-muted)]">
                  Active domains
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.domains.map((domain) => (
                    <a
                      key={domain.label}
                      href={domain.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/70 px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
                    >
                      <Globe
                        className="h-3.5 w-3.5 text-[var(--accent-cobalt)]"
                        aria-hidden="true"
                      />
                      <span>{domain.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Obfuscated Channels */}
            <div className="space-y-4 lg:col-span-6">
              {DIRECT_CHANNELS.map((channel) => {
                const isCopied = copiedKey === channel.key;
                const Icon =
                  channel.key === "whatsapp" ? MessageCircle : Mail;

                return (
                  <div
                    key={channel.key}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/75 p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-cobalt-soft)] text-[var(--accent-cobalt)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                            {channel.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {channel.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpen(channel.key)}
                          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent-cobalt)] px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          <span>{channel.actionLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(channel.key)}
                          aria-label={`Copy ${channel.title}`}
                          className="surface-panel inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
                        >
                          {isCopied ? (
                            <>
                              <Check
                                className="h-4 w-4 text-[var(--accent-amber)]"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Social Links */}
              <div className="flex flex-wrap gap-2 pt-2">
                {profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-primary)]"
                  >
                    <span>{social.short}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
