export interface JourneyMilestone {
  step: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    step: "01",
    period: "2026",
    role: "PKL Engineer & PSAJ Full-Stack Builder",
    organization: "Sistem Inventaris Barang & LITERIA Digital Library",
    summary:
      "Shipped production-grade Laravel 13 inventory software with 4-tier RBAC, stock ledgers, activity logs, and a full security audit closing injection and session issues — alongside building LITERIA (Next.js 16 + Prisma + PostgreSQL + Better Auth OTP).",
    highlights: [
      "46/46 automated regression tests staying green in production",
      "Dual-hostname Nginx separation & Better Auth Email OTP",
    ],
    tags: ["Laravel 13", "Next.js 16", "PostgreSQL", "AppSec Audit"],
  },
  {
    step: "02",
    period: "2026",
    role: "Full-Stack Web Cohort & Capstone Developer",
    organization: "Coding Camp 2026 by DBS Foundation & Dicoding",
    summary:
      "Completed the intensive full-stack web track and shipped KerjaIn / SkillMatch under the Future-Ready Work & Economy theme — helping SMK students discover internships, jobs, and AI-generated career roadmaps.",
    highlights: [
      "React (Vite) + Tailwind CSS frontend paired with Laravel 12 Sanctum API",
      "End-to-end delivery from problem framing to public launch",
    ],
    tags: ["React", "Laravel 12", "AI Roadmap", "Dicoding"],
  },
  {
    step: "03",
    period: "2025",
    role: "Hackathon Builder & Frontend Engineer",
    organization: "BPJS Hackathon & IMPHNEN x Kolosal.ai Hackathon",
    summary:
      "Collaborated under intense hackathon deadlines to design and integrate AI-driven prototypes — including JKN AI Navigator for calmer healthcare flows and Web KulinaAI supporting inclusive local businesses.",
    highlights: [
      "Rapid UI architecture, API integration, and live judge presentations",
      "Built standalone realtime & computer vision lab experiments",
    ],
    tags: ["Hackathon", "React", "AI Integration", "Teamwork"],
  },
  {
    step: "04",
    period: "2024 — Present",
    role: "PPLG Student (Software & Game Development)",
    organization: "SMK Informatika Fithrah Insani, Cimahi",
    summary:
      "Started formal software engineering studies in Cimahi. Moved rapidly beyond classroom HTML/CSS/JS into React, TypeScript, Three.js, GSAP motion choreography, Linux environments, and cybersecurity fundamentals.",
    highlights: [
      "8 Dicoding graduation certificates across Web, React, Back-End & AWS Gen AI",
      "Built 12+ public web applications and spatial 3D portfolio experiments",
    ],
    tags: ["PPLG", "Three.js", "GSAP", "Cybersecurity"],
  },
];
