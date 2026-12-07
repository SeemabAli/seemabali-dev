export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  /** Optional — falls back to `description` in the UI if not provided. */
  longDescription?: string;
  category:
  | "Featured Work"
  | "AI & Full-Stack"
  | "Cloud & Full-Stack"
  | "Full-Stack Web"
  | "Enterprise Systems"
  | "NextJS & Database Application";
  technologies: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  /** Optional — not every project has a deployed demo yet. Projects/ProjectModal
   *  both hide the "Live Demo" button when this is missing rather than
   *  rendering a broken link. */
  liveUrl?: string;
  featured: boolean;
  accentColor: string; // Tailwind gradient or hex
  badgeText: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  color: string;
  skills: {
    name: string;
    level: "Advanced" | "Proficient" | "Specialized" | "Learning";
    badge?: string;
  }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  impactPoints: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
  details: string;
  coursework: string[];
  achievements: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  /** One of the preset icon keys mapped in Certifications.tsx */
  issuerKey: "meta" | "w3schools" | "udemy" | "navttc" | "hitesh";
  /** External link — defaults to LinkedIn certifications if no specific URL */
  url: string;
}

export interface PersonalInfo {
  name: string;
  /** Short studio/site wordmark shown in the Navbar logo — also the
   *  start-word the Hero's scramble animation resolves from, so keep
   *  this in sync with Hero's START_WORD if you change it. */
  brand: string;
  /** Short two-word role shown large in the hero, e.g. "Software Developer".
   *  The Hero component splits this on the first space and renders the
   *  first word bold / the rest italic — keep it to two words for that
   *  treatment to look right. */
  role: string;
  title: string;
  badge: string;
  heroHeadline: string;
  heroBio: string;
  aboutBio: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  /** Chest-up portrait used behind/under the hero wordmark. Plain or
   *  transparent background works best since it sits directly on black.
   *  Drop the file in /public/images/ and point this at it. */
  heroPhoto: string;
  stats: { value: string; label: string; sub: string }[];
}

export const portfolioData = {
  personal: {
    name: "Seemab Ali",
    brand: "Seemab",
    role: "Full-Stack Engineer",
    title: "Full-Stack Software Engineer (MERN & Next.js) | Frontend & AI Developer | Sitecore CMS & Technical SEO",
    badge: "Available for opportunities",
    heroHeadline: "Building modern digital experiences with code & AI.",
    heroBio:
      "I’m Seemab Ali, a Software Engineering graduate and Full-Stack Software Engineer specializing in MERN, Next.js 15, TypeScript, FastAPI, Sitecore CMS, and Technical SEO.",
    aboutBio:
      "Software Engineering graduate and Full-Stack Software Engineer specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js), Next.js 15, TypeScript, and Python (FastAPI). Skilled in enterprise Sitecore CMS & Content Hub workflows, LLM/RAG pipelines, AWS cloud delivery (S3, CloudFront), Technical SEO, and actively learning Shopify e-commerce development.",
    location: "Lahore, Pakistan (Remote / Worldwide)",
    email: "seemabali@proton.me",
    github: "https://github.com/Seemabali",
    linkedin: "https://linkedin.com/in/seemabali7335",
    resumeUrl: "/files/Seemab_Ali_Resume.pdf",
    heroPhoto: "/images/hero-portrait.png",
    stats: [
      { value: "1yr+", label: "Professional Experience", sub: "7 Kings Code & Total Soft" },
      { value: "4+", label: "Production Apps Shipped", sub: "Full-Stack, AI & Cloud" },
      { value: "3.3", label: "BS SE CGPA (Graduated)", sub: "1st in Punjab Board DAE" },
      { value: "8", label: "Certifications Earned", sub: "Meta, Udemy, W3Schools" },
    ],
  } as PersonalInfo,

  skills: [
    {
      title: "Frontend & Web",
      description: "Crafting modular, high-performance, and type-safe web interfaces optimized for Core Web Vitals.",
      iconName: "Layout",
      color: "from-blue-500 to-cyan-400",
      skills: [
        { name: "Next.js 15 (App Router, SSR, SSG)", level: "Advanced", badge: "Primary" },
        { name: "React.js", level: "Advanced", badge: "Core" },
        { name: "TypeScript", level: "Advanced", badge: "Strict" },
        { name: "JavaScript (ES6+)", level: "Advanced" },
        { name: "Tailwind CSS & shadcn/ui", level: "Advanced", badge: "UI" },
        { name: "Redux Toolkit & Context API", level: "Proficient" },
        { name: "HTML5, CSS3 & Responsive Design", level: "Advanced" },
        { name: "Core Web Vitals", level: "Advanced", badge: "Perf" },
      ],
    },
    {
      title: "Backend & Databases",
      description: "Designing scalable RESTful APIs, RBAC authentication systems, and high-throughput databases.",
      iconName: "Server",
      color: "from-emerald-500 to-teal-400",
      skills: [
        { name: "Node.js & Express.js", level: "Advanced", badge: "MERN" },
        { name: "Python & FastAPI", level: "Proficient", badge: "Python API" },
        { name: "MongoDB & Mongoose", level: "Advanced", badge: "NoSQL" },
        { name: "SQL", level: "Proficient" },
        { name: "RESTful APIs", level: "Advanced" },
        { name: "RBAC, NextAuth.js & JWT Auth", level: "Advanced", badge: "Security" },
        { name: "Vector DBs (Qdrant, Pinecone)", level: "Proficient", badge: "AI DB" },
      ],
    },
    {
      title: "AI, CMS & Cloud DevOps",
      description: "Building LLM & RAG workflows, administering Sitecore CMS/Content Hub, and delivering cloud infrastructure.",
      iconName: "Cpu",
      color: "from-purple-500 to-pink-400",
      skills: [
        { name: "OpenAI & Gemini APIs", level: "Advanced", badge: "LLMs" },
        { name: "LangChain, RAG & AI Agents", level: "Specialized", badge: "AI" },
        { name: "Sitecore CMS & Content Hub", level: "Proficient", badge: "Enterprise" },
        { name: "AWS (S3, CloudFront)", level: "Proficient", badge: "Cloud" },
        { name: "Docker & CI/CD", level: "Proficient" },
        { name: "Git, GitHub & Vercel", level: "Advanced" },
        { name: "Jira, Azure DevOps & Agile", level: "Proficient" },
        { name: "LiveKit & TUS Protocol", level: "Proficient", badge: "Media" },
      ],
    },
    {
      title: "SEO, Analytics & E-Commerce",
      description: "Driving organic search visibility with Technical SEO, structured data, search analytics, and learning Shopify.",
      iconName: "Wrench",
      color: "from-amber-500 to-orange-400",
      skills: [
        { name: "Technical SEO", level: "Proficient", badge: "Core" },
        { name: "On-Page & Off-Page SEO", level: "Proficient" },
        { name: "Keyword Research & SEMrush", level: "Proficient", badge: "Analytics" },
        { name: "Google Keyword Planner & Trends", level: "Proficient" },
        { name: "Schema.org Structured Data", level: "Proficient", badge: "Schema" },
        { name: "Crawlability, Indexing & Lighthouse", level: "Advanced" },
        { name: "Shopify Development", level: "Learning", badge: "Learning" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "bari-arabians",
      title: "BariArabians",
      tagline: "Commercial Equine & Stud Farm Platform",
      description:
        "Full-stack commercial web platform with SSR, NextAuth.js RBAC, MongoDB record management, and Technical SEO (Schema.org & keyword-targeted content).",
      longDescription:
        "Built and deployed a full-stack commercial web platform featuring Server-Side Rendering (SSR), Role-Based Access Control (RBAC) via NextAuth.js, and dynamic MongoDB record management. Executed On-Page and Technical SEO—implementing dynamic metadata, Schema.org structured data, and keyword-targeted content researched via SEMrush, Google Keyword Planner, and Google Trends.",
      category: "Featured Work",
      technologies: [
        "Next.js",
        "TypeScript",
        "MongoDB",
        "Tailwind CSS",
        "NextAuth.js",
        "Technical SEO",
      ],
      features: [
        "Server-Side Rendering (SSR) for fast initial load and crawlability",
        "Role-Based Access Control (RBAC) via NextAuth.js",
        "Dynamic MongoDB equine & stud record management",
        "Dynamic metadata and Schema.org structured data for Technical SEO",
        "Keyword-targeted content researched via SEMrush, Google Keyword Planner & Google Trends",
      ],
      metrics: [
        { label: "Rendering", value: "SSR" },
        { label: "SEO", value: "Schema.org" },
        { label: "Status", value: "Live" },
      ],
      githubUrl: "https://github.com/SeemabAli/bari-arabians",
      liveUrl: "https://bariarabians.vercel.app",
      featured: true,
      accentColor: "from-green-600 via-emerald-600 to-teal-600",
      badgeText: "Featured Work",
    },
    {
      id: "codescry-ai",
      title: "CodeScry AI",
      tagline: "AI Code Review Assistant",
      description:
        "Full-stack AI code analysis platform using Next.js 15 and FastAPI to detect logic defects, security issues, and best-practice violations with structured JSON fixes.",
      longDescription:
        "Built a full-stack AI code analysis platform using Next.js 15 and FastAPI to evaluate JavaScript, React, and MERN stack codebases for logic defects, security issues, and engineering best practices. Implemented JWT authentication, MongoDB analytics dashboards, and a FastAPI + LangChain + OpenAI API pipeline enforcing structured JSON outputs for automated code scores and fixes.",
      category: "AI & Full-Stack",
      technologies: [
        "Next.js 15",
        "TypeScript",
        "FastAPI",
        "Python",
        "LangChain",
        "OpenAI API",
        "MongoDB",
      ],
      features: [
        "Evaluates JavaScript, React, and MERN codebases for logic defects & security issues",
        "FastAPI + LangChain + OpenAI API pipeline enforcing structured JSON outputs",
        "Automated code quality scores and actionable fix suggestions",
        "JWT authentication and MongoDB analytics dashboards",
      ],
      metrics: [
        { label: "Review Speed", value: "< 2.4s" },
        { label: "Output", value: "Strict JSON" },
        { label: "Stack", value: "Next.js + FastAPI" },
      ],
      githubUrl: "https://github.com/SeemabAli/codescry-ai",
      featured: true,
      accentColor: "from-blue-600 via-indigo-600 to-purple-600",
      badgeText: "Featured AI Project",
    },
    {
      id: "vorpaste",
      title: "Vorpaste",
      tagline: "Cloud File Transfer & Media Delivery System",
      description:
        "Cloud file-transfer platform supporting chunked, resumable uploads via the TUS Protocol, backed by AWS S3 object storage and AWS CloudFront edge delivery.",
      longDescription:
        "Engineered a scalable cloud file-transfer and media delivery platform supporting chunked, resumable uploads via the TUS Protocol, backed by AWS S3 object storage and AWS CloudFront global edge delivery for fast, reliable media distribution.",
      category: "Cloud & Full-Stack",
      technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "TUS Protocol",
        "AWS S3",
        "CloudFront",
      ],
      features: [
        "Chunked, resumable file uploads powered by the TUS Protocol",
        "Scalable object storage architecture on AWS S3",
        "Low-latency global media delivery via AWS CloudFront CDN",
        "Full-stack Next.js, TypeScript, Node.js, and Express.js architecture",
      ],
      metrics: [
        { label: "Uploads", value: "Resumable TUS" },
        { label: "Storage", value: "AWS S3" },
        { label: "CDN", value: "CloudFront" },
      ],
      githubUrl: "https://github.com/Seemabali",
      featured: true,
      accentColor: "from-cyan-600 via-sky-600 to-blue-600",
      badgeText: "Cloud & AWS",
    },
    {
      id: "lecture-timetable-system",
      title: "Automated Lecture Timetable System",
      tagline: "Constraint-Based University Scheduling & Resource Optimization",
      description:
        "An automated scheduling platform designed to eliminate academic timetable clashes, allocate lecture halls dynamically, and respect faculty constraints.",
      longDescription:
        "Developed to resolve complex academic scheduling conflicts, this system employs algorithmic constraint satisfaction logic to generate optimal weekly timetables across departments. Features multi-role authentication for Deans, Faculty, and Students with real-time room clash prevention.",
      category: "Full-Stack Web",
      technologies: [
        "Next.js",
        "TypeScript",
        "MongoDB",
        "Mongoose",
        "NextAuth.js",
        "Tailwind CSS",
      ],
      features: [
        "Role-based access control (Admin, Department Head, Faculty, Student)",
        "Constraint-satisfaction automated timetable generation algorithm",
        "Faculty time-slot availability and workload preference management",
        "Instant conflict detection for room double-booking & instructor overlaps",
      ],
      metrics: [
        { label: "Clash Reduction", value: "100%" },
        { label: "Generation Time", value: "< 4s" },
        { label: "Supported Rooms", value: "50+ Venues" },
      ],
      githubUrl: "https://github.com/SeemabAli/fyp-altms",
      featured: true,
      accentColor: "from-emerald-600 via-teal-600 to-cyan-600",
      badgeText: "University Automation",
    },
    {
      id: "attendance-management-system",
      title: "Attendance Management System",
      tagline: "Full-Stack Enterprise MERN Attendance & Analytics Engine",
      description:
        "A robust MERN-based tracking platform for monitoring workforce attendance, generating monthly payroll-ready reports, and streamlining leave requests.",
      longDescription:
        "A scalable MERN stack web application built for academic institutions and corporate teams. Provides fine-grained attendance marking, leave approval workflows, QR/ID verification capabilities, and aggregate attendance trend visualization.",
      category: "Enterprise Systems",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT Auth",
        "Tailwind CSS",
        "Chart.js",
      ],
      features: [
        "Daily attendance check-in / check-out with geolocation tagging",
        "Automated monthly percentage calculations & employee profiles",
        "Leave request submission, review, and approval workflow",
        "CSV & PDF export for academic/HR compliance reporting",
      ],
      metrics: [
        { label: "Uptime", value: "99.9%" },
        { label: "Data Export", value: "Instant CSV/PDF" },
        { label: "User Roles", value: "3 Tiers" },
      ],
      githubUrl: "https://github.com/Seemabali/attendance-management-system",
      featured: true,
      accentColor: "from-amber-600 via-orange-600 to-red-600",
      badgeText: "MERN Stack Application",
    },
  ] as Project[],

  experience: [
    {
      role: "Junior Frontend Developer & Sitecore CMS Content Specialist",
      company: "7 Kings Code",
      location: "Lahore, Pakistan",
      period: "May 2026 – Sep 2026",
      type: "Enterprise Experience",
      description:
        "Engineered scalable frontend architectures and managed enterprise Sitecore CMS & Content Hub workflows for multi-brand European web platforms.",
      responsibilities: [
        "Engineered scalable frontend architectures for CWS Workwear, Hygiene, and Healthcare, a large-scale enterprise web platform, using Next.js, React.js, TypeScript, Sitecore CMS, and Tailwind CSS.",
        "Operated as a Sitecore CMS Content Expert, managing enterprise content modeling, component authoring, and digital asset organization within Sitecore CMS and Sitecore Content Hub.",
        "Optimized Core Web Vitals, semantic HTML structure, and cross-browser compatibility, strengthening Technical SEO readiness and page load performance across multi-brand web properties.",
        "Integrated RESTful APIs and backend services within Agile/Scrum sprints using Jira and Azure DevOps.",
      ],
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Sitecore CMS",
        "Sitecore Content Hub",
        "Tailwind CSS",
        "Technical SEO",
        "REST APIs",
        "Jira",
        "Azure DevOps",
      ],
      impactPoints: [
        "Delivered modular frontend architectures across CWS Workwear, Hygiene, and Healthcare.",
        "Managed enterprise content modeling & digital assets in Sitecore CMS and Content Hub.",
        "Strengthened Core Web Vitals, semantic HTML, and Technical SEO readiness across multi-brand properties.",
      ],
    },
    {
      role: "Junior Web Developer",
      company: "Total Soft Solutions",
      location: "Chakwal, Pakistan",
      period: "Feb 2025 – May 2025",
      type: "Client Platforms",
      description:
        "Built type-safe, responsive React & TypeScript client platforms and refactored reusable component libraries for faster team delivery.",
      responsibilities: [
        "Developed type-safe, responsive frontend platforms for MBNCO Logistics and AceBeauty using React.js, TypeScript, JavaScript (ES6+), and Tailwind CSS.",
        "Resolved rendering bottlenecks and refactored reusable component libraries, improving team delivery turnaround by 10%.",
      ],
      technologies: [
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
      ],
      impactPoints: [
        "Shipped responsive frontend platforms for MBNCO Logistics and AceBeauty.",
        "Improved team delivery turnaround by 10% via reusable component libraries.",
        "Resolved frontend rendering bottlenecks across production views.",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: "Bachelor of Software Engineering",
      institution: "Virtual University of Pakistan",
      period: "2022 – 2026",
      status: "Graduated · CGPA 3.3 / 4.0",
      details:
        "Comprehensive 4-year Software Engineering degree covering data structures, full-stack web architecture, distributed systems, databases, and AI engineering principles.",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Software Architecture & Design",
        "Web Systems & Technologies",
        "Database Management Systems (RDBMS & NoSQL)",
        "Operating Systems & Computer Networks",
        "Software Quality Engineering & Testing",
        "Artificial Intelligence & Machine Learning Fundamentals",
      ],
      achievements: [
        "Graduated with a CGPA of 3.3 / 4.0 in Software Engineering.",
        "Built and defended an automated university timetable constraint solver as Final Year Project.",
      ],
    },
    {
      degree: "Diploma of Associate Engineering (DAE) in Mechatronics",
      institution: "GCT Chakwal",
      period: "2018 – 2021",
      status: "1st Position in Punjab Board (3228/3450)",
      details:
        "Three-year technical engineering diploma combining electronics, control systems, automation, and precision engineering fundamentals.",
      coursework: [
        "Embedded & Control Systems",
        "Industrial Automation & Robotics",
        "Digital Electronics & Microcontrollers",
        "Applied Mathematics & Engineering Mechanics",
      ],
      achievements: [
        "Secured 1st Position across the Punjab Board of Technical Education with 3228 / 3450 marks.",
      ],
    },
  ] as EducationItem[],

  chatbot: {
    name: "AI Chatbot",
    subtitle: "Ask me anything about Seemab Ali's skills, projects, and background.",
    suggestedQuestions: [
      "Who is Seemab Ali?",
      "What technologies does he use?",
      "Tell me about his projects",
      "What is his experience?",
      "How can I contact him?",
      "Is Seemab available for work?",
    ],
  },

  certifications: [
    {
      title: "META Front-End Developer",
      issuer: "Meta (Facebook)",
      year: "2024",
      issuerKey: "meta",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "META Back-End Developer",
      issuer: "Meta (Facebook)",
      year: "2024",
      issuerKey: "meta",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "META JavaScript Programming",
      issuer: "Meta (Facebook)",
      year: "2024",
      issuerKey: "meta",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "META Version Control",
      issuer: "Meta (Facebook)",
      year: "2024",
      issuerKey: "meta",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "Certified React Developer",
      issuer: "W3Schools",
      year: "2024",
      issuerKey: "w3schools",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "The Complete 2024 Web Development Bootcamp",
      issuer: "Dr. Angela Yu / Udemy",
      year: "2024",
      issuerKey: "udemy",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "Full Stack Development",
      issuer: "Hitesh Choudhary",
      year: "2025",
      issuerKey: "hitesh",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
    {
      title: "NAVTTC — Summer of Code",
      issuer: "NAVTTC Pakistan",
      year: "2024",
      issuerKey: "navttc",
      url: "https://linkedin.com/in/seemabali7335/details/certifications/",
    },
  ] as CertificationItem[],
};