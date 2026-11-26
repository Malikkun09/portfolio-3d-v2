export type SkillGroupId = "frontend" | "backend" | "security" | "design";

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  subtitle: string;
  accent: string;
  /** Normalized 2D node center inside the interactive constellation map (0..100) */
  hub: { x: number; y: number };
  skills: {
    name: string;
    focus: string;
    angle: number;
    radius: number;
  }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & 3D Web",
    subtitle: "Interactive interfaces, WebGL graphics, and scroll choreography",
    accent: "#4F8BFF",
    hub: { x: 28, y: 34 },
    skills: [
      { name: "React", focus: "Component systems & hooks", angle: -150, radius: 17 },
      { name: "Next.js", focus: "App Router, SSR & static builds", angle: -115, radius: 20 },
      { name: "TypeScript", focus: "Strict domain modeling", angle: -75, radius: 18 },
      { name: "Three.js & R3F", focus: "3D scenes, shaders & instancing", angle: -30, radius: 22 },
      { name: "GSAP", focus: "ScrollTrigger & timeline motion", angle: 25, radius: 18 },
      { name: "Tailwind CSS", focus: "Token-driven responsive styling", angle: 120, radius: 19 },
      { name: "Vite", focus: "Fast SPA tooling", angle: 165, radius: 16 },
      { name: "HTML5 & CSS3", focus: "Semantic accessible markup", angle: 75, radius: 17 },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    subtitle: "Relational schemas, REST APIs, auth flows, and AI pipelines",
    accent: "#38BDF8",
    hub: { x: 72, y: 34 },
    skills: [
      { name: "Laravel", focus: "RBAC, Sanctum, Blade & Eloquent", angle: -145, radius: 18 },
      { name: "Node.js", focus: "Server runtimes & streaming", angle: -95, radius: 20 },
      { name: "PostgreSQL", focus: "Relational data & Prisma ORM", angle: -40, radius: 19 },
      { name: "MySQL", focus: "Inventory ledgers & indexing", angle: 15, radius: 17 },
      { name: "Express", focus: "Lightweight REST services", angle: 65, radius: 18 },
      { name: "Prisma & SQLite", focus: "Type-safe migrations", angle: 125, radius: 19 },
      { name: "MongoDB & GraphQL", focus: "Flexible document & graph queries", angle: 170, radius: 17 },
      { name: "Python & OpenCV", focus: "YOLO-World vision & scripting", angle: -10, radius: 22 },
    ],
  },
  {
    id: "security",
    title: "Cybersecurity & Ops",
    subtitle: "Application hardening, Linux workflows, and defensive auditing",
    accent: "#F5A524",
    hub: { x: 30, y: 70 },
    skills: [
      { name: "Web Security", focus: "Injection, CSRF & session hardening", angle: -155, radius: 18 },
      { name: "Pentesting", focus: "Reconnaissance & vulnerability analysis", angle: -105, radius: 20 },
      { name: "OWASP Top 10", focus: "Secure-by-design checkpoints", angle: -45, radius: 18 },
      { name: "Linux", focus: "Daily shell, SSH & Nginx routing", angle: 25, radius: 19 },
      { name: "Docker", focus: "Reproducible local & server stacks", angle: 95, radius: 17 },
      { name: "Git & Testing", focus: "Regression suites & clean VCS", angle: 150, radius: 18 },
    ],
  },
  {
    id: "design",
    title: "Design, AI & Cloud",
    subtitle: "Visual hierarchy, multimodal prompting, and production shipping",
    accent: "#A78BFA",
    hub: { x: 70, y: 70 },
    skills: [
      { name: "UI/UX Design", focus: "Typography, contrast & flows", angle: -145, radius: 18 },
      { name: "Figma", focus: "Wireframes & component specs", angle: -85, radius: 19 },
      { name: "Prompt Craft & AI", focus: "Multimodal NIM & agent workflows", angle: -25, radius: 20 },
      { name: "AWS Cloud", focus: "Cloud & Gen AI foundations", angle: 40, radius: 18 },
      { name: "Vercel & Hosting", focus: "Domains, DNS & production CI", angle: 115, radius: 18 },
      { name: "VS Code", focus: "Custom dev ergonomics", angle: 165, radius: 16 },
    ],
  },
];
