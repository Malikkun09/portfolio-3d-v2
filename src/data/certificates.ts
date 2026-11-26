export type CertificateCategory = "Dicoding" | "Hackathon" | "Cloud & AI";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  year: string;
  pages: string[];
  pdfUrl?: string;
  description: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "idcloudhost-autonomous-ai",
    title: "IDCloudHost — The Power of Autonomous AI",
    issuer: "IDCloudHost",
    category: "Cloud & AI",
    year: "2026",
    pages: ["/certificates/Sertifikat11.png"],
    description:
      'Tech community session by IDCloudHost exploring "The Power of Autonomous AI" — designing Hermes Agent as an autonomous AI assistant, workflow automation, and modern cloud infrastructure for AI engineering.',
  },
  {
    id: "dicoding-cloud-genai-aws",
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    category: "Cloud & AI",
    year: "2025",
    pages: [
      "/certificates/sertfikat6-1.png",
      "/certificates/sertfikat6-2.png",
      "/certificates/sertfikat6-3.png",
    ],
    pdfUrl: "/certificates/sertfikat6.pdf",
    description:
      "Graduation certificate verifying foundational cloud computing architecture, core AWS services, and Generative AI concepts on Amazon Web Services.",
  },
  {
    id: "hackathon-imphnen-participation",
    title: "Hackathon IMPHNEN x Kolosal.ai — Sertifikat Partisipasi",
    issuer: "IMPHNEN x Kolosal.ai",
    category: "Hackathon",
    year: "2025",
    pages: ["/certificates/sertifikat9.png"],
    description:
      'Participation certificate for the IMPHNEN x Kolosal.ai Hackathon themed "Inovasi AI: Mendorong Usaha Lokal dengan AI Inklusif".',
  },
  {
    id: "hackathon-imphnen-attendance",
    title: "Hackathon IMPHNEN x Kolosal AI — Sertifikat Kehadiran",
    issuer: "IMPHNEN Community",
    category: "Hackathon",
    year: "2025",
    pages: ["/certificates/sertifikat10.png"],
    description:
      "Verified attendance certificate as a participant of the IMPHNEN x Kolosal AI Hackathon held on December 7, 2025.",
  },
  {
    id: "dicoding-backend-js",
    title: "Belajar Back-end Pemula dengan JavaScript",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2025",
    pages: ["/certificates/sertfikat1-1.png", "/certificates/sertfikat1-2.png"],
    pdfUrl: "/certificates/sertfikat1.pdf",
    description:
      "Dicoding graduation certificate for Back-End Web Development with JavaScript — covering RESTful API architecture, Node.js servers, and backend fundamentals.",
  },
  {
    id: "dicoding-react",
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2025",
    pages: ["/certificates/sertfikat2-1.png", "/certificates/sertfikat2-2.png"],
    pdfUrl: "/certificates/sertfikat2.pdf",
    description:
      "Graduation certificate proving competency in building interactive, stateful component-driven web applications with React.",
  },
  {
    id: "dicoding-frontend-web",
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2025",
    pages: ["/certificates/sertfikat3-1.png", "/certificates/sertfikat3-2.png"],
    pdfUrl: "/certificates/sertfikat3.pdf",
    description:
      "Graduation certificate verifying interactive DOM manipulation, web storage, and responsive frontend implementation.",
  },
  {
    id: "dicoding-js-basics",
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2025",
    pages: [
      "/certificates/sertfikat4-1.png",
      "/certificates/sertfikat4-2.png",
      "/certificates/sertfikat4-3.png",
    ],
    pdfUrl: "/certificates/sertfikat4.pdf",
    description:
      "Graduation certificate covering JavaScript core fundamentals: data structures, functional programming, asynchronous flows, and modular design.",
  },
  {
    id: "dicoding-web-basics",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2024",
    pages: [
      "/certificates/sertfikat5-1.png",
      "/certificates/sertfikat5-2.png",
      "/certificates/sertfikat5-3.png",
    ],
    pdfUrl: "/certificates/sertfikat5.pdf",
    description:
      "Graduation certificate covering semantic HTML5, modern CSS layout systems, and accessible responsive web page foundations.",
  },
  {
    id: "dicoding-logic-101",
    title: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2024",
    pages: ["/certificates/sertfikat7-1.png", "/certificates/sertfikat7-2.png"],
    pdfUrl: "/certificates/sertfikat7.pdf",
    description:
      "Dicoding graduation certificate verifying algorithmic thinking, Boolean logic, and structured problem-solving fundamentals.",
  },
  {
    id: "dicoding-software-dev-basics",
    title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    issuer: "Dicoding Indonesia",
    category: "Dicoding",
    year: "2024",
    pages: [
      "/certificates/sertfikat8-1.png",
      "/certificates/sertfikat8-2.png",
      "/certificates/sertfikat8-3.png",
      "/certificates/sertfikat8-4.png",
    ],
    pdfUrl: "/certificates/sertfikat8.pdf",
    description:
      "Comprehensive 4-page Dicoding graduation certificate establishing core software engineering literacy, workflow habits, and industry readiness.",
  },
];
