export interface SeamProject {
  id: "rumi" | "vesper" | "resonance";
  title: string;
  year: string;
  category: string;
  summary: string;
  difference: string;
  screenNote: string;
  ruleTitle: string;
  ruleLines: [string, string, string];
  tradeoff: string;
  tools: string[];
  liveUrl: string;
  githubUrl: string;
  screenshotWebp: string;
  screenshotPng: string;
  screenshotAlt: string;
}

export interface ProofTool {
  name: string;
  role: string;
  usedIn: string;
}

export interface ShortlistGroup {
  id: "frontend" | "fullstack" | "reliability";
  label: string;
  focus: string;
  projectIds: Array<"rumi" | "vesper" | "resonance" | "inventry" | "resumind" | "flow-batch-automator">;
}

export const afterimageBio = {
  name: "Mahmud Tella",
  handle: "@mahmudbuilds",
  role: "Full-stack software engineer",
  location: "Nigeria, working remotely worldwide",
  timezone: "WAT (UTC+1)",
  replyTime: "Usually replies within a day",
  availability: "Open to full-time software roles",
  repoCount: "27 public repositories on GitHub",
  email: "mahxgithub@gmail.com",
  github: "https://github.com/mahmudbuilds",
  twitter: "https://x.com/mahmudbuilds",
  resumePdfUrl: "/Mahmud-Tella-Resume.pdf",
};

export const seamProjects: SeamProject[] = [
  {
    id: "rumi",
    title: "Rumi",
    year: "2026",
    category: "Full-stack web app",
    summary:
      "Helps flatmates split prepaid electricity, shared router data, and rent without chasing transfer screenshots. When the pot reaches 100%, the bill pays itself.",
    difference:
      "The screen shows one shared progress bar. Behind it, every payment webhook is checked directly against the payment provider before any share turns paid.",
    screenNote: "One shared link updates live for every flatmate without refreshing.",
    ruleTitle: "How a bill settles safely",
    ruleLines: [
      "Verify the meter number, data plan, or landlord bank account before collecting money.",
      "Re-check every payment callback directly with the payment server so spoofed messages fail.",
      "Trigger fulfillment at 100% funded with retries, refunds, and printable receipts.",
    ],
    tradeoff:
      "Every payment takes one extra server check before clearing, which prevents fake receipts.",
    tools: ["Next.js", "TypeScript", "Convex", "Clerk", "Payments"],
    liveUrl: "https://rumi-umber.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/rumi",
    screenshotWebp: "/projects/rumi.webp",
    screenshotPng: "/projects/rumi.png",
    screenshotAlt:
      "Rumi landing page showing Split Bills & Beyond headline, roommate hero portrait, and Shared Electricity pot card",
  },
  {
    id: "vesper",
    title: "Vesper",
    year: "2025",
    category: "Interface study",
    summary:
      "A keyboard-first workspace built around calm motion, instant shortcuts, and local browser storage so notes work offline with no account.",
    difference:
      "The screen feels light and immediate. Underneath, shortcut listeners stay silent while typing and motion only moves transform and opacity layers.",
    screenNote: "Open commands, switch views, and write notes without leaving the keyboard.",
    ruleTitle: "How it stays responsive at 60 FPS",
    ruleLines: [
      "Listen for global shortcuts only when focus is outside a text box.",
      "Animate panels with transform and opacity shifts instead of triggering full-page reflows.",
      "Save edits straight inside browser storage so the next visit opens with zero loading screen.",
    ],
    tradeoff:
      "Notes stay on one device instead of syncing to the cloud, trading cross-device sync for instant speed and privacy.",
    tools: ["React 19", "TypeScript", "Tailwind CSS", "Motion"],
    liveUrl: "https://vesper--ai.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/vesper",
    screenshotWebp: "/projects/vesper.webp",
    screenshotPng: "/projects/vesper.png",
    screenshotAlt:
      "Vesper keyboard-first developer workspace showing the hero screen and command palette preview",
  },
  {
    id: "resonance",
    title: "Resonance",
    year: "2025",
    category: "Voice & AI studio",
    summary:
      "Turns written scripts into spoken audio and custom voices in over 9 languages, with waveform playback and automatic backup switching during traffic limits.",
    difference:
      "The screen looks like a quiet script editor. Behind it, a server checks credits first and rotates to a backup API key if the main voice line gets busy.",
    screenNote: "Record or upload a sample clip, generate narration, and scrub the finished waveform.",
    ruleTitle: "How voice exports survive busy limits",
    ruleLines: [
      "Verify the signed-in user and character balance on the server before calling the voice API.",
      "If the active API key hits a quota limit, pause quietly and switch to a healthy backup key.",
      "Re-create custom voices from the saved audio sample so the listener gets the clip anyway.",
    ],
    tradeoff:
      "Server-side balance checks happen before every run, keeping usage counts accurate across open tabs.",
    tools: ["Next.js", "TypeScript", "Convex", "Clerk", "Audio"],
    liveUrl: "https://tryresonance.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/resonance",
    screenshotWebp: "/projects/resonance.webp",
    screenshotPng: "/projects/resonance.png",
    screenshotAlt:
      "Resonance voice studio showing the script editor, speaker picker, and sound wave player",
  },
];

export const proofTools: ProofTool[] = [
  { name: "TypeScript", role: "Shared types between screens and servers.", usedIn: "All projects" },
  { name: "React 19 & Next.js", role: "Fast pages, protected routes, and live UI updates.", usedIn: "Rumi, Vesper, Resonance, Inventry" },
  { name: "Tailwind CSS & Motion", role: "Consistent spacing, themes, and transform-only animation.", usedIn: "Rumi, Vesper, this site" },
  { name: "Python & Django REST", role: "Logins, validation, and three-role staff permissions.", usedIn: "Inventry" },
  { name: "PostgreSQL", role: "Atomic transactions and row-level locking for stock accuracy.", usedIn: "Inventry" },
  { name: "Convex", role: "Real-time queries, server metering, and retry actions.", usedIn: "Rumi, Resonance" },
  { name: "Clerk & Role Checks", role: "Route guards and server-verified permissions.", usedIn: "Rumi, Resonance, Inventry" },
  { name: "Chrome Manifest V3", role: "Isolated side panels and direct folder saving.", usedIn: "Flow Batch Automator" },
];

export const storyTimeline = [
  {
    period: "2023",
    title: "Started building in public",
    detail: "Joined GitHub and learned full-stack development by shipping working apps.",
  },
  {
    period: "2024",
    title: "Stock safety and browser tools",
    detail: "Built Inventry for accurate warehouse stock, ResuMind for private PDF checks, and Flow Batch Automator.",
  },
  {
    period: "2025 to now",
    title: "Real-time apps and interface craft",
    detail: "Shipped Rumi, Resonance, and Vesper. Open to full-time software engineering roles.",
  },
];

export const shortlistGroups: ShortlistGroup[] = [
  {
    id: "frontend",
    label: "Frontend & motion",
    focus: "Keyboard ergonomics, responsive interfaces, and calm transitions without layout jumps.",
    projectIds: ["vesper", "resonance", "rumi"],
  },
  {
    id: "fullstack",
    label: "Full-stack & payments",
    focus: "Live databases, auth, verified webhooks, and end-to-end ownership from UI to server.",
    projectIds: ["rumi", "inventry", "resonance"],
  },
  {
    id: "reliability",
    label: "Reliability & browser tools",
    focus: "Preventing race conditions, protecting user files locally, and automating repetitive work.",
    projectIds: ["inventry", "resumind", "flow-batch-automator"],
  },
];

export const shortlistReasons: Record<
  "rumi" | "vesper" | "resonance" | "inventry" | "resumind" | "flow-batch-automator",
  string
> = {
  rumi: "Verifies bank/meter accounts upfront and confirms payment webhooks on the server.",
  vesper: "Keeps panel motion on transform/opacity layers with offline browser storage.",
  resonance: "Rotates API keys automatically and re-clones custom voices from saved samples.",
  inventry: "Locks the warehouse row during checkout so two orders never sell the last item.",
  resumind: "Parses two-column PDFs in browser memory with zero file uploads.",
  "flow-batch-automator": "Writes full 2K/4K files directly to a chosen folder inside an isolated side panel.",
};
