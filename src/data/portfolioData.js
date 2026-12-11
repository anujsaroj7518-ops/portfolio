export const PROFILE = {
  name: "Anuj Saroj",
  initials: "AS",
  role: "Web Developer",
  tagline: "Full-Stack & AI-Integrated Web Builder",
  location: "Ghaziabad, Uttar Pradesh",
  email: "anujsaroj7518@gmail.com",
  bio: "BCA student at H R Institute of Technology (HRIT University), Ghaziabad, focused on building fast, scalable, and user-centric web applications. From full-stack MERN platforms and Next.js PWAs to privacy-first AI browser extensions, I love turning ambitious ideas into reliable products.",
  availability: "Open to Web Dev Internships & Freelance Projects",
  socials: {
    github: "https://github.com/anujsaroj7518-ops",
    linkedin: "https://www.linkedin.com",
    leetcode: "https://leetcode.com",
  },
  stats: [
    { label: "Featured Builds", value: "04+" },
    { label: "SIH Hackathons", value: "2025 & 26" },
    { label: "LeetCode JS", value: "50+" },
    { label: "Public Coding", value: "90 Days" },
  ],
};

export const EDUCATION = [
  {
    degree: "BCA — Bachelor of Computer Applications",
    institution: "H R Institute of Technology (HRIT University)",
    location: "Morta, Ghaziabad",
    period: "July 2025 – July 2028 (Expected)",
    highlights: [
      "Building full-stack MERN, Next.js, and FastAPI systems alongside core CS fundamentals.",
      "Active hackathon builder representing college teams in Smart India Hackathon 2025 & 2026.",
      "Completed Delta Full Stack Web Development certification from Apna College alongside academic coursework.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    subtitle: "Core programming & markup",
    items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Web Frameworks & UI",
    subtitle: "Modern frontend & API architecture",
    items: [
      "React",
      "Next.js 14",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "FastAPI",
    ],
  },
  {
    title: "Tools & Infrastructure",
    subtitle: "Databases, cloud assets & workflow",
    items: [
      "MongoDB",
      "MySQL",
      "Docker",
      "Git & GitHub",
      "REST APIs",
      "Postman",
      "Cloudinary",
      "VS Code",
    ],
  },
  {
    title: "AI, ML & Concepts",
    subtitle: "Applied intelligence & edge vision",
    items: [
      "Deep Learning",
      "Transformers",
      "RAG",
      "Gemini API",
      "ONNX Runtime Web",
      "Tesseract.js",
      "MediaPipe",
    ],
  },
  {
    title: "AI Developer Stack",
    subtitle: "Rapid prototyping & engineering",
    items: ["ChatGPT", "Gemini", "Cursor", "Claude"],
  },
];

export const PROJECTS = [
  {
    id: "yatrigan",
    title: "Yatrigan — Live Indian Railways Tracker",
    category: "Full-Stack",
    badge: "PWA • Real-Time Maps",
    year: "2026",
    impact: "Offline-resilient PWA with live map, weather & terrain telemetry",
    summary:
      "A mobile-first installable web application tracking live train locations, delays, and platform info across Indian Railways on an interactive map.",
    highlights: [
      "Interactive MapLibre GL map displaying live train position, delay telemetry, and platform updates.",
      "Real-time search by train name or number backed by an instant offline fallback mode.",
      "Displays live OpenWeatherMap conditions at every stop and terrain features (bridges, tunnels, elevation) via OpenTopography.",
      "Installable PWA featuring saved favorite trains, search history, and smooth transitions.",
    ],
    tech: [
      "Next.js 14",
      "TypeScript",
      "React 18",
      "MapLibre GL",
      "Zustand",
      "TanStack Query",
      "Tailwind CSS",
      "RailRadar API",
    ],
    repoUrl: "https://github.com/anujsaroj7518-ops",
    liveUrl: "https://yatrigan-iota.vercel.app",
  },
  {
    id: "index-platform",
    title: "Index — Jobs, Networking & Referral Platform",
    category: "Full-Stack",
    badge: "MERN + Gemini AI",
    year: "2026",
    impact: "1.1 MB → ~45 kB initial JS bundle via route code-splitting",
    summary:
      "A unified MERN job portal combining job discovery, a verified employee referral marketplace, a community feed, and an AI Cold Email Assistant.",
    highlights: [
      "Built Referral Connect so verified tech employees can publish referral slots and candidates can send one-click personalized mailto: requests.",
      "Integrated Google Gemini API on the backend for 5 outreach email categories with secure env key handling and deterministic offline fallback.",
      "Cut initial JS bundle from 1.1 MB to ~45 kB using React.lazy route splitting, Vite vendor chunking, and React.memo.",
      "Implemented JWT auth, 4-role RBAC (Job Seeker, Employee, Recruiter, Admin), and Cloudinary resume uploads across 7+ REST API modules.",
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux Toolkit",
      "Tailwind CSS",
      "Cloudinary",
      "Gemini API",
    ],
    repoUrl: "https://github.com/anujsaroj7518-ops/job-portal",
    liveUrl: "https://index-ten-sand-63.vercel.app",
  },
  {
    id: "idot-agent",
    title: "IDot Agent — Privacy-Preserving AI Browser Agent",
    category: "AI & ML",
    badge: "SIH 2026 • ISRO (SIH26171)",
    year: "2026",
    impact: "100% on-device PII detection & redaction gate before cloud inference",
    summary:
      "A lightweight Chrome MV3 extension built for Smart India Hackathon 2026 that sanitizes screenshots and DOM data locally before reaching any cloud VLM.",
    highlights: [
      "Client-side perception pipeline pairing a DOM scanner, Tesseract.js OCR, and MediaPipe face detection.",
      "Feeds detected sensitive elements into a PII detector, redaction engine, and strict payload verification gate.",
      "Hybrid architecture combining ONNX Runtime Web (WebGPU/WASM), a FastAPI Qwen-VL backend adapter, and offline heuristic fallback.",
      "Includes an auditability pipeline storing before/after screenshots and privacy telemetry for compliance logging.",
    ],
    tech: [
      "Chrome MV3",
      "JavaScript",
      "ONNX Runtime Web",
      "Tesseract.js",
      "MediaPipe",
      "Python",
      "FastAPI",
      "Pydantic",
    ],
    repoUrl: "https://github.com/anujsaroj7518-ops",
    liveUrl: "",
  },
  {
    id: "dropout-prediction",
    title: "AI Dropout Prediction & Counseling System",
    category: "AI & ML",
    badge: "SIH 2025 • Govt. of Rajasthan",
    year: "2025",
    impact: "Multi-tier risk classification + scholarship & mentor matching",
    summary:
      "Prototype platform built for Smart India Hackathon 2025 (PS 25102) that predicts student dropout risk and connects at-risk learners with mentors and scholarships.",
    highlights: [
      "Classifies students into Low, Medium, or High dropout risk tiers using attendance, grades, failures, and fee delay metrics.",
      "Unified analytics dashboard featuring color-coded risk indicators and actionable mentor suggestions.",
      "Integrated college discovery and scholarship matching modules to support students beyond early warning detection.",
      "Designed a scalable React/Next.js + Node.js + FastAPI ML architecture powered by Logistic Regression and Random Forest models.",
    ],
    tech: [
      "React / Next.js",
      "Node.js",
      "MySQL / MongoDB",
      "FastAPI",
      "Logistic Regression",
      "Random Forest",
    ],
    repoUrl: "https://github.com/anujsaroj7518-ops",
    liveUrl: "",
  },
];

export const ACHIEVEMENTS = [
  {
    tag: "Hackathon • 2026",
    title: "Smart India Hackathon 2026 — Team Local Host",
    subtitle: "Problem Statement SIH26171 (ISRO) • Smart Automation",
    description:
      "Engineered IDot Agent for on-device visual perception and PII redaction in lightweight AI browser agents.",
  },
  {
    tag: "Hackathon • 2025",
    title: "Smart India Hackathon 2025 — Team Hashtag",
    subtitle: "Problem Statement 25102 (Govt. of Rajasthan) • Smart Automation",
    description:
      "Built an AI-based Dropout Prediction & Counseling platform combining ML risk scoring with mentor and scholarship matching.",
  },
  {
    tag: "Problem Solving",
    title: "50+ JavaScript Problems Solved on LeetCode",
    subtitle: "Data Structures & Algorithms",
    description:
      "Consistent algorithmic practice strengthening core JavaScript logic, edge-case handling, and clean problem decomposition.",
  },
  {
    tag: "Consistency",
    title: "90-Day Public Coding Challenge",
    subtitle: "LinkedIn Build-in-Public",
    description:
      "Documented 90 consecutive days of web development progress, problem solving, and project milestones publicly on LinkedIn.",
  },
];

export const CERTIFICATES = [
  {
    title: "Delta — Full Stack Web Development",
    issuer: "Apna College",
    mentor: "Shradha Khapra (Co-Founder)",
    credentialId: "6aafad4c835680b8670d6edc",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "MongoDB"],
    summary:
      "Certificate of Completion for completing the Delta Full Stack Web Development program covering frontend, backend, databases, and full-stack deployment.",
  },
];
