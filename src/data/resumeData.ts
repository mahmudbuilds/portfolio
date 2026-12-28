import type { ResumeData } from "../types";

export const resumeData: ResumeData = {
  name: "Mahmud Tella",
  location: "Lagos, Nigeria (Remote)",
  contacts: [
    { label: "mahxgithub@gmail.com", href: "mailto:mahxgithub@gmail.com" },
    { label: "mahmudtella.vercel.app", href: "https://mahmudtella.vercel.app" },
    { label: "github.com/mahmudbuilds", href: "https://github.com/mahmudbuilds" },
  ],
  education: [
    {
      institution: "Obafemi Awolowo University",
      location: "Ile-Ife, Nigeria",
      degree: "Bachelor of Science in Computer Science with Mathematics",
      dates: "2025 – 2030 (Expected)",
    },
  ],
  projects: [
    {
      name: "Rumi",
      stack: "Next.js 16, React 19, TypeScript, Convex, Clerk, Novac API",
      links: [
        { label: "Live Demo", href: "https://rumi-umber.vercel.app" },
        { label: "GitHub", href: "https://github.com/mahmudbuilds/rumi" },
      ],
      bullets: [
        "Engineered a real-time shared bill-splitting platform across 3 settlement modes (prepaid electricity tokens, shared router data, and rent/vendor NUBAN payouts) with automatic fulfillment triggered at 100% pot funding.",
        "Designed a 7-table reactive Convex ledger with dedicated virtual accounts, live payment status propagation, household invite codes, cooldown-limited reminders, QR share links, and canvas-exported PNG receipts.",
        "Hardened payment integrity with HMAC-signed server/viewer tokens, sliding-window rate limiting, webhook IP allowlisting, and server-side Novac API transaction re-verification to block spoofed or duplicate credits.",
      ],
    },
    {
      name: "Inventry",
      stack: "Next.js 16, TypeScript, Python, Django REST Framework, PostgreSQL",
      links: [
        { label: "Live Demo", href: "https://inventry-roan.vercel.app" },
        { label: "GitHub", href: "https://github.com/mahmudbuilds/inventry" },
      ],
      bullets: [
        "Architected a multi-warehouse inventory platform eliminating race-condition overselling by serializing concurrent stock-decrement writes inside atomic PostgreSQL transactions with row-level locking (SELECT FOR UPDATE).",
        "Built a decoupled Python/Django REST Framework API enforcing stateless JWT authentication, 3-tier role-based access control (Admins, Managers, Staff), serializer validation, low-stock alerts, and relational audit trails.",
        "Developed a responsive Next.js 16 operations dashboard with role-scoped navigation and optimistic UI updates across desktop, tablet, and warehouse floor devices.",
      ],
    },
    {
      name: "Resonance",
      stack: "Next.js 16, TypeScript, Convex, Clerk, Inworld TTS, Wavesurfer.js",
      links: [
        { label: "Live Demo", href: "https://tryresonance.vercel.app" },
        { label: "GitHub", href: "https://github.com/mahmudbuilds/resonance" },
      ],
      bullets: [
        "Built a real-time AI speech synthesis and voice-cloning studio spanning 9+ languages with live microphone capture, uploaded audio cloning, and interactive Wavesurfer.js waveform playback and scrubbing.",
        "Engineered an automated multi-key API failover layer in Convex serverless actions that detects upstream quota errors, rotates to a healthy provider key, and re-clones custom voices from cached audio buffers.",
        "Implemented atomic, server-enforced character-level credit metering via Convex mutations paired with Clerk middleware route guards to prevent client-side quota bypass.",
      ],
    },
    {
      name: "ResuMind",
      stack: "React Router 7, TypeScript, Vite, Tailwind CSS, Client-Side PDF Parsing",
      links: [
        { label: "Live Demo", href: "https://resumind-khaki.vercel.app" },
        { label: "GitHub", href: "https://github.com/mahmudbuilds/ResuMind" },
      ],
      bullets: [
        "Created a 100% client-side ATS resume analyzer that eliminates backend PII storage (0 bytes uploaded) by running PDF extraction, tokenization, and job-description keyword gap scoring entirely in browser memory.",
        "Implemented coordinate-aware PDF text reconstruction clustering bounding boxes by column geometry to preserve sequential reading order across multi-column resume layouts.",
      ],
    },
    {
      name: "Flow Batch Automator",
      stack: "JavaScript, Chrome Manifest V3, Shadow DOM, File System Access API, IndexedDB",
      links: [
        { label: "GitHub", href: "https://github.com/mahmudbuilds/flow-batch-automator" },
      ],
      bullets: [
        "Developed a Chrome Manifest V3 extension bridging a MAIN-world binary buffer interceptor with the extension context to stream uncompressed 2K/4K media directly to authorized folders with filename conflict resolution.",
        "Encapsulated the injected side panel inside a closed Shadow Root driven by a MutationObserver state machine and IndexedDB-persisted directory handles, isolating UI controls from host page DOM changes.",
      ],
    },
  ],
  experience: [
    {
      role: "Independent Full-Stack Software Engineer",
      dates: "2023 – Present",
      organization: "Self-Directed Product Engineering",
      location: "Lagos, Nigeria (Remote)",
      bullets: [
        "Architected, shipped, and maintained end-to-end web products and browser tools across 30+ public GitHub repositories, owning relational schema design, API contracts, security boundaries, and production deployments.",
        "Engineered fault-tolerant backend systems combining PostgreSQL transactional row locking, HMAC-verified payment webhooks, stateless JWT/RBAC permissions, and automated multi-key serverless failover.",
        "Built responsive React and TypeScript interfaces, including a keyboard-first 60 FPS GPU-composited workspace (Vesper) and local-first privacy tools, shipped via Vercel and automated CI/CD workflows.",
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL (PostgreSQL)", "HTML/CSS", "Rust"],
    },
    {
      category: "Frameworks & Libraries",
      items: [
        "React 19",
        "Next.js 16",
        "React Router 7",
        "Django REST",
        "Node.js",
        "Tailwind CSS",
        "Vite",
        "Motion",
        "Wavesurfer.js",
      ],
    },
    {
      category: "Databases & Backend",
      items: [
        "PostgreSQL",
        "Convex",
        "Prisma",
        "SQLite",
        "Supabase",
        "REST APIs",
        "Clerk",
        "JWT Authentication",
        "RBAC",
        "Webhooks",
      ],
    },
    {
      category: "Developer Tools & Testing",
      items: [
        "Git",
        "GitHub Actions",
        "Playwright",
        "Vitest",
        "Jest",
        "Vercel",
        "Chrome Manifest V3",
        "IndexedDB",
      ],
    },
  ],
};
