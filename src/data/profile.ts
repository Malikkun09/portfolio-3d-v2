export interface CapabilityPillar {
  id: string;
  label: string;
  title: string;
  summary: string;
  items: { title: string; detail: string }[];
}

export interface WorkflowStep {
  phase: string;
  title: string;
  detail: string;
}

export const profile = {
  brand: "MALIK",
  displayName: "Malik Fajar",
  fullName: "Muhammad Malik Fajar El Syarif",
  shortIntro: "Call me Malik",
  role: "Full-Stack Developer, Cybersecurity Learner & 3D Web Builder",
  school: "SMK Informatika Fithrah Insani",
  program: "Grade 12 PPLG",
  location: "Cimahi, Indonesia",
  timeZone: "Asia/Jakarta",
  availability: "Open for internships, collaboration, and select builds",
  whatsappDisplay: "+62 889-1983-723",
  heroHeadline: "Building secure web systems and tactile 3D interfaces.",
  heroSubcopy:
    "I learn by building — websites, full-stack systems, AI tools, and spatial experiments that turn ideas into something people can open in a browser and actually use.",
  quote:
    "Software, UI/UX, AI, and security are the lanes I keep walking — still a student, already shipping work.",
  aboutParagraphs: [
    "Hey, I'm Malik — a Grade 12 PPLG student at SMK Informatika Fithrah Insani in Cimahi, Indonesia. I stopped treating code as a school subject the moment I realized I could ship real systems people depend on.",
    "My work bridges two sides: backend discipline (Laravel, Next.js, PostgreSQL, role-based access, security auditing, and regression testing) and expressive frontend craft (Three.js, WebGL shaders, GSAP scroll choreography, and honest UI hierarchy).",
    "When I'm not in class or on PKL, I'm usually inside a Linux terminal, auditing an auth flow, shaping a Figma wireframe, or tuning an animation curve until the interface feels alive.",
  ],
  portraitStates: {
    default: "/images/profile.jpg",
    hover: "/images/MalikProfile.png",
    pressed: "/images/eyeclosemalik.png",
  },
  quickFacts: [
    { label: "Education", value: "Grade 12 PPLG", detail: "SMK Informatika Fithrah Insani" },
    { label: "Security Focus", value: "AppSec & Pentesting", detail: "OWASP, RBAC & audit discipline" },
    { label: "Engineering", value: "Full-Stack Web", detail: "Next.js, React, Laravel & SQL" },
    { label: "Creative Tech", value: "3D & Motion", detail: "Three.js, R3F, GLSL & GSAP" },
  ],
  navLinks: [
    { id: "work", label: "Work", href: "#work" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "journey", label: "Journey", href: "#journey" },
    { id: "certificates", label: "Certificates", href: "#certificates" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  domains: [
    { label: "malikfajar.me", href: "https://malikfajar.me", note: "Primary portfolio" },
    { label: "malikfajar.my.id", href: "https://malikfajar.my.id", note: "Live apps hub" },
    { label: "malikdev.dpdns.org", href: "https://malikdev.dpdns.org", note: "PKL deployment" },
    { label: "malikfajar.tech", href: "https://malikfajar.tech", note: "Experiments" },
  ],
  socials: [
    { label: "GitHub (Malikkun09)", short: "GitHub", href: "https://github.com/Malikkun09" },
    { label: "GitHub (MalikSMK09)", short: "GitHub SMK", href: "https://github.com/MalikSMK09" },
    {
      label: "LinkedIn",
      short: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-malik-fajar-el-syarif-05773a392",
    },
    { label: "Instagram", short: "Instagram", href: "https://instagram.com/malikajasih" },
    { label: "Dev.to", short: "Dev.to", href: "https://dev.to/malikkun09" },
  ],
} as const;

export const capabilities: CapabilityPillar[] = [
  {
    id: "engineering",
    label: "Software",
    title: "Full-Stack Web Development",
    summary:
      "I build websites and applications end-to-end — React, Next.js, TypeScript, and Laravel when the product needs real relational data and strict permissions.",
    items: [
      { title: "Next.js & React Interfaces", detail: "Component-driven UIs that stay fast and maintainable as features scale" },
      { title: "Laravel & Prisma Backends", detail: "CRUD systems, role-based access, audit trails, and PostgreSQL/MySQL workflows" },
      { title: "Production Deployment", detail: "Getting builds online reliably across Vercel, Nginx, and shared hosting" },
    ],
  },
  {
    id: "motion",
    label: "Spatial & Motion",
    title: "3D Web & Interaction",
    summary:
      "Motion is part of the interface, not decoration. Scroll choreography, shaders, and hover physics should clarify hierarchy and respond with physical weight.",
    items: [
      { title: "Three.js & React Three Fiber", detail: "Custom GLSL shaders, instanced geometry, lighting rigs, and adaptive DPR" },
      { title: "GSAP & ScrollTrigger", detail: "Pinned storytelling stages, scrubbed timelines, and reduced-motion safety" },
      { title: "Micro-Interaction Craft", detail: "Magnetic buttons, crisp state transitions, and zero layout thrashing" },
    ],
  },
  {
    id: "security",
    label: "Security",
    title: "Cybersecurity & Hardening",
    summary:
      "Learning pentesting and application security shapes how I architect apps: assume hostile input, lock down sessions, and test every boundary.",
    items: [
      { title: "Web Security Auditing", detail: "Closing injection paths, broken access controls, and unsafe session handling" },
      { title: "Regression & Edge Testing", detail: "Automated feature tests verifying permissions and transaction integrity" },
      { title: "Linux & DevOps Fluency", detail: "Comfortable in Linux terminals, Docker containers, and clean Git histories" },
    ],
  },
  {
    id: "design",
    label: "Design",
    title: "UX/UI Systems",
    summary:
      "Interfaces that are honest about hierarchy — typography, contrast, and spatial breathing room doing the heavy lifting so the next action is always obvious.",
    items: [
      { title: "Visual Hierarchy & Type", detail: "Deliberate font pairings, readable measures, and WCAG-verified contrast" },
      { title: "Responsive Systems", detail: "Layouts designed to hold their character cleanly from 375px mobile to 4K" },
      { title: "AI-Augmented Workflows", detail: "Using AI models and prompt craft as collaborators, never substitutes for judgment" },
    ],
  },
];

export const buildWorkflow: WorkflowStep[] = [
  {
    phase: "01",
    title: "Understand the problem",
    detail: "Identify who uses the tool, where friction lives, and what a verifiable outcome looks like.",
  },
  {
    phase: "02",
    title: "Sketch structure & data",
    detail: "Map pages, user roles, database schemas, and access boundaries before styling a pixel.",
  },
  {
    phase: "03",
    title: "Build core & visual craft",
    detail: "Pair clean TypeScript/Laravel logic with deliberate typography, 3D depth, and tactile feedback.",
  },
  {
    phase: "04",
    title: "Audit edges & ship live",
    detail: "Test permissions, broken states, and mobile touch ergonomics — then deploy on a real domain.",
  },
];
