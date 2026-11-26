export interface ProjectMediaItem {
  type: "image" | "video";
  src: string;
  alt: string;
}

export interface FlagshipProject {
  id: string;
  title: string;
  year: string;
  context: string;
  badge?: string;
  tagline: string;
  description: string[];
  highlights: string[];
  tags: string[];
  accent: string;
  cover: string;
  videoPreview?: string;
  gallery: ProjectMediaItem[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ArchiveProject {
  id: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl: string;
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "multimodal-chatbot",
    title: "Multimodal Chatbot",
    year: "2026",
    context: "AI Product",
    badge: "New",
    tagline: "Streaming multimodal AI workspace supporting text, images, MP4 video, and documents.",
    description: [
      "An interactive multimodal AI assistant engineered for real-world media inspection: upload images, MP4 video clips, or documents and receive streaming Markdown responses with toggleable reasoning traces.",
      "Powered by NVIDIA Nemotron Omni with automatic fallback to OpenRouter multimodal models when rate limits occur. Session memory stays client-side in your browser — zero forced login, with automatic 30-minute media purge.",
    ],
    highlights: [
      "Streaming SSE completions with model thinking trace toggle",
      "Automatic provider fallback & payload budget validation",
      "Tested modular architecture (13 Vitest suites covering retries & compression)",
    ],
    tags: ["Next.js", "TypeScript", "NVIDIA NIM", "OpenRouter", "Streaming AI"],
    accent: "#4F8BFF",
    cover: "/projects/project-chatbot/project-chatbot.webp",
    gallery: [
      { type: "image", src: "/projects/project-chatbot/project-chatbot.webp", alt: "Multimodal Chatbot main interface" },
      { type: "image", src: "/projects/project-chatbot/1.webp", alt: "Multimodal Chatbot streaming response view" },
    ],
    liveUrl: "https://chatbot.malikfajar.me",
    githubUrl: "https://github.com/Malikkun09/chatbot-v2",
  },
  {
    id: "literia",
    title: "LITERIA Digital Library",
    year: "2026",
    context: "PSAJ Capstone",
    badge: "New",
    tagline: "Community digital document repository with dual-hostname admin separation and Email OTP auth.",
    description: [
      "Built from scratch for PSAJ Praktik Pemrograman 2026/2027: a public digital document repository where verified community members upload educational papers, preview documents online, and download originals safely.",
      "Engineered on Next.js 16 App Router, PostgreSQL, Prisma ORM, and Better Auth with Email OTP verification — using Nginx middleware routing to isolate member and admin hostnames.",
    ],
    highlights: [
      "Prisma schema covering Users, Documents, Categories, Favorites, Reports & Audit Logs",
      "Better Auth + Email OTP verification with Zod environment validation",
      "Dual-hostname Nginx separation for member catalog vs admin moderation",
    ],
    tags: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Better Auth"],
    accent: "#38BDF8",
    cover: "/projects/literia/cover.svg",
    gallery: [
      { type: "image", src: "/projects/literia/cover.svg", alt: "LITERIA Digital Library architecture overview" },
    ],
    githubUrl: "https://github.com/Malikkun09/literia",
  },
  {
    id: "inventaris-pkl",
    title: "Sistem Inventaris Barang",
    year: "2026",
    context: "PKL Production",
    tagline: "Security-audited Laravel 13 inventory platform with 4-tier RBAC and 46 green regression tests.",
    description: [
      "Production inventory management system built during my PKL internship: tracks stock ledgers, item mutations, and complete activity logs across four accountable roles — Super Admin, Admin, Staff Gudang, and Viewer.",
      "Passed a dedicated security audit hardening SQL injection surfaces, session management, and database transaction integrity, backed by 46 passing automated regression tests deployed on live hosting.",
    ],
    highlights: [
      "4-tier Role-Based Access Control with immutable stock audit trail",
      "Security audit addressing injection, sessions, and transaction integrity",
      "46 automated regression tests staying green in production",
    ],
    tags: ["Laravel 13", "PHP 8.3", "MySQL", "Security Audit", "RBAC"],
    accent: "#F5A524",
    cover: "/projects/project3/project3.webp",
    gallery: [
      { type: "image", src: "/projects/project3/9.webp", alt: "Inventaris dashboard overview" },
      { type: "image", src: "/projects/project3/10.webp", alt: "Inventaris stock ledger table" },
      { type: "image", src: "/projects/project3/11.webp", alt: "Inventaris role management" },
      { type: "image", src: "/projects/project3/12.webp", alt: "Inventaris activity log view" },
      { type: "image", src: "/projects/project3/1.webp", alt: "Inventaris item detail screen" },
      { type: "image", src: "/projects/project3/3.webp", alt: "Inventaris report export view" },
    ],
    liveUrl: "https://malikdev.dpdns.org",
    githubUrl: "https://github.com/Malikkun09/pkl-crud-laravel-2",
  },
  {
    id: "skillmatch",
    title: "SkillMatch / KerjaIn",
    year: "2026",
    context: "Coding Camp Capstone",
    tagline: "Career and internship discovery platform for SMK students with an AI learning roadmap.",
    description: [
      "Capstone project for Coding Camp 2026 by DBS Foundation & Dicoding under the Future-Ready Work & Economy theme. Connects SMK students with internships, entry-level jobs, and structured career paths in one place.",
      "Combines a fast React + Vite + TailwindCSS frontend with a Laravel 12 API, Laravel Sanctum authentication, and an AI-powered roadmap generator tailored to each student's target role.",
    ],
    highlights: [
      "AI career roadmap generator personalized for SMK majors",
      "React + TailwindCSS SPA backed by Laravel 12 & Sanctum auth",
      "Shipped as final capstone for DBS Foundation x Dicoding Coding Camp 2026",
    ],
    tags: ["React", "Laravel 12", "Tailwind CSS", "Sanctum", "AI Roadmap"],
    accent: "#6366F1",
    cover: "/projects/project4/project4.webp",
    gallery: [
      { type: "image", src: "/projects/project4/1.webp", alt: "SkillMatch landing interface" },
      { type: "image", src: "/projects/project4/2.webp", alt: "SkillMatch job discovery feed" },
      { type: "image", src: "/projects/project4/4.webp", alt: "SkillMatch student profile builder" },
      { type: "image", src: "/projects/project4/7.webp", alt: "SkillMatch AI roadmap view" },
      { type: "image", src: "/projects/project4/8.webp", alt: "SkillMatch opportunity filters" },
      { type: "image", src: "/projects/project4/11.webp", alt: "SkillMatch mobile responsive screens" },
    ],
    liveUrl: "https://skillmatch.malikfajar.me",
    githubUrl: "https://github.com/Malikkun09/skillmatch-website-open-source",
  },
  {
    id: "yolo-world",
    title: "YOLO-World Object Tracker",
    year: "2026",
    context: "Computer Vision",
    tagline: "Open-vocabulary real-time object detection and multi-object tracking on NVIDIA T4 GPU.",
    description: [
      "An end-to-end computer vision experiment running on Google Colab's NVIDIA T4 GPU: ingests raw video footage, detects open-vocabulary targets frame-by-frame, and maintains persistent tracking IDs across motion.",
      "Pairs YOLO-World open-vocabulary detection with ByteTrack multi-object tracking and OpenCV video rendering to export annotated movement telemetry clips.",
    ],
    highlights: [
      "Open-vocabulary zero-shot detection via YOLO-World",
      "Persistent multi-object ID tracking using ByteTrack",
      "GPU-accelerated OpenCV inference & annotated MP4 export on T4",
    ],
    tags: ["Python", "YOLO-World", "ByteTrack", "OpenCV", "CUDA T4"],
    accent: "#F59E0B",
    cover: "/projects/project6/project6.webp",
    videoPreview: "/projects/project6/video.mp4",
    gallery: [
      { type: "video", src: "/projects/project6/video.mp4", alt: "YOLO-World tracked video output" },
      { type: "image", src: "/projects/project6/1.webp", alt: "YOLO-World detection bounding boxes" },
      { type: "image", src: "/projects/project6/4.webp", alt: "YOLO-World Colab pipeline notebook" },
      { type: "image", src: "/projects/project6/3.webp", alt: "YOLO-World frame tracking analysis" },
    ],
    liveUrl: "https://colab.research.google.com/drive/19-Skg9xP5XlDy1SPo1K8EMoQyb_xTNkk",
  },
  {
    id: "courtline",
    title: "Courtline",
    year: "2026",
    context: "Interactive Craft",
    tagline: "Motion-focused web composition pushing pacing, layout rhythm, and responsive transitions.",
    description: [
      "Courtline is an interactive visual playground built to push timing, transitions, and editorial composition until every scroll and hover feels deliberate rather than scripted.",
      "Constructed with Next.js and TailwindCSS, prioritizing fast initial paint, crisp typography, and responsive visual cadence across desktop and mobile screens.",
    ],
    highlights: [
      "Custom choreography exploring scroll cadence and tactile transitions",
      "Sharp typographic composition with balanced whitespace",
      "Optimized asset delivery on Next.js & Tailwind CSS",
    ],
    tags: ["Next.js", "Tailwind CSS", "Motion Design", "UI/UX"],
    accent: "#EAB308",
    cover: "/projects/project5/project5.webp",
    gallery: [
      { type: "image", src: "/projects/project5/1.webp", alt: "Courtline hero composition" },
      { type: "image", src: "/projects/project5/2.webp", alt: "Courtline editorial showcase" },
      { type: "image", src: "/projects/project5/5.webp", alt: "Courtline typography detail" },
      { type: "image", src: "/projects/project5/6.webp", alt: "Courtline layout section" },
      { type: "image", src: "/projects/project5/7.webp", alt: "Courtline interactive state" },
      { type: "image", src: "/projects/project5/8.webp", alt: "Courtline footer layout" },
    ],
    liveUrl: "https://courtline.malikfajar.me",
    githubUrl: "https://github.com/MalikSMK09/courtline-23.06.2026",
  },
  {
    id: "jkn-bpjs",
    title: "JKN BPJS AI Navigator",
    year: "2026",
    context: "BPJS Hackathon",
    tagline: "Calmer healthcare navigation interface built to reduce patient friction under pressure.",
    description: [
      "Rapidly prototyped during the BPJS Hackathon to reimagine how Indonesian citizens navigate JKN healthcare services — replacing confusing multi-menu trees with guided, calm, AI-assisted flows.",
      "Focused on clarity under stress: fewer required steps, plain-language service guidance, and instant cross-device accessibility.",
    ],
    highlights: [
      "AI-assisted triage & service finder simplifying JKN workflows",
      "High-clarity hierarchy designed for stressed first-time users",
      "Prototyped, integrated, and pitched to hackathon judges under tight deadlines",
    ],
    tags: ["React", "AI Assistant", "Healthcare UX", "Hackathon"],
    accent: "#06B6D4",
    cover: "/projects/project1/project1.webp",
    videoPreview: "/projects/project1/video.mp4",
    gallery: [
      { type: "video", src: "/projects/project1/video.mp4", alt: "JKN BPJS Navigator walkthrough" },
      { type: "image", src: "/projects/project1/1.webp", alt: "JKN BPJS main dashboard" },
      { type: "image", src: "/projects/project1/5.webp", alt: "JKN BPJS AI assistant flow" },
      { type: "image", src: "/projects/project1/6.webp", alt: "JKN BPJS service cards" },
      { type: "image", src: "/projects/project1/8.webp", alt: "JKN BPJS responsive overview" },
    ],
    liveUrl: "https://jkn-bpjs-projek.malikfajar.my.id",
    githubUrl: "https://github.com/Malikkun09/jkn-ai-navigator",
  },
  {
    id: "eduverse",
    title: "EduVerse",
    year: "2026",
    context: "EdTech UI",
    tagline: "Neo-brutalist modern education platform proving clarity and bold character can coexist.",
    description: [
      "An educational web platform designed with a bold neo-brutalist visual language that keeps learning modules immediately scannable instead of flattening personality into generic templates.",
      "Built with React and TypeScript to test responsive grid systems, accessible reading contrast, and structured student navigation.",
    ],
    highlights: [
      "Distinctive neo-brutalist identity with disciplined readability",
      "Structured learning flows & responsive module cards",
      "Open-source TypeScript & React implementation",
    ],
    tags: ["React", "TypeScript", "UI/UX", "EdTech"],
    accent: "#818CF8",
    cover: "/projects/project2/project2.webp",
    videoPreview: "/projects/project2/video.mp4",
    gallery: [
      { type: "video", src: "/projects/project2/video.mp4", alt: "EduVerse interactive demo video" },
      { type: "image", src: "/projects/project2/1.webp", alt: "EduVerse hero screen" },
      { type: "image", src: "/projects/project2/2.webp", alt: "EduVerse course catalog" },
      { type: "image", src: "/projects/project2/3.webp", alt: "EduVerse learning module" },
    ],
    liveUrl: "https://eduverse.malikfajar.my.id",
    githubUrl: "https://github.com/Malikkun09/eduverse-open-source",
  },
  {
    id: "oled-portfolio",
    title: "OLED Portfolio Experiment",
    year: "2026",
    context: "Prompt Architecture",
    tagline: "True-black panel aesthetic exploring prompt-directed design systems and walkthrough motion.",
    description: [
      "An experimental single-pass OLED portfolio crafted through structured prompt architecture rather than forking a starter template.",
      "Explores extreme high-contrast OLED panel surfaces, modular lab entries, and disciplined dark-mode typography.",
    ],
    highlights: [
      "Custom prompt-engineered visual language from blank canvas",
      "True-black OLED panel contrast & spatial section transitions",
      "Recorded end-to-end interactive walkthrough showcase",
    ],
    tags: ["TypeScript", "UI Experiment", "Prompt Craft", "Motion"],
    accent: "#10B981",
    cover: "/projects/project7/project7.webp",
    videoPreview: "/projects/project7/video.mp4",
    gallery: [
      { type: "video", src: "/projects/project7/video.mp4", alt: "OLED Portfolio walkthrough video" },
      { type: "image", src: "/projects/project7/1.webp", alt: "OLED Portfolio hero panel" },
      { type: "image", src: "/projects/project7/2.webp", alt: "OLED Portfolio work showcase" },
      { type: "image", src: "/projects/project7/3.webp", alt: "OLED Portfolio lab view" },
    ],
    githubUrl: "https://github.com/Malikkun09/porto-opus5",
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    id: "attendance-system",
    title: "Teacher & Student Attendance",
    year: "2025",
    category: "School System",
    summary: "Web-based attendance tracker for teachers and students combining Laravel, MySQL, and a Python API bridge.",
    tags: ["Laravel", "MySQL", "Python API", "Bootstrap"],
    image: "/images/project-attendance.jpg",
    liveUrl: "https://kehadiran-siswa-dan-guru.malikfajar.my.id",
    githubUrl: "https://github.com/Malikkun09/kehadiran-with-API-and-python-web",
  },
  {
    id: "chatlive",
    title: "ChatLive Realtime",
    year: "2025",
    category: "Realtime Web",
    summary: "Instant WebSocket messaging application built with Node.js for low-latency room communication.",
    tags: ["Node.js", "WebSockets", "Realtime"],
    image: "/images/project-chat.jpg",
    liveUrl: "https://chatlive.malikfajar.my.id",
    githubUrl: "https://github.com/Malikkun09/chatlive-BETA-",
  },
  {
    id: "api-downloader",
    title: "API Downloader Service",
    year: "2025",
    category: "Backend API",
    summary: "Modular REST API backend for media downloading with MySQL persistence and structured endpoints.",
    tags: ["Node.js", "Express", "MySQL", "REST"],
    image: "/images/project-api.jpg",
    liveUrl: "https://malikfajar.my.id",
    githubUrl: "https://github.com/MalikSMK09/mlikfjr-api",
  },
  {
    id: "media-2-link",
    title: "Media 2 Link",
    year: "2025",
    category: "Web Utility",
    summary: "Lightweight tool for bundling and sharing multiple hosted media links from one clean URL.",
    tags: ["React", "Vite", "REST API"],
    image: "/images/project-media.jpg",
    liveUrl: "https://media2link.malikfajar.my.id",
    githubUrl: "https://github.com/Malikkun09/Media-Share-With-Link",
  },
];
