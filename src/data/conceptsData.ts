import type { AppRoute } from "../utils/router";

export interface ConceptMeta {
  id: Exclude<AppRoute, "/">;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  bestFor: string;
  feel: string;
}

export interface PlainNode {
  id: string;
  step: string;
  title: string;
  shortNote: string;
  why: string;
  edgeCase: string;
  detailTag: string;
}

export interface PlainDataField {
  group: string;
  fields: string[];
  note: string;
}

export interface PlainProject {
  id: "rumi" | "vesper" | "resonance" | "inventry" | "resumind" | "flow-batch-automator";
  title: string;
  dateLabel: string;
  releaseTag: string;
  status: string;
  category: "Interface" | "Voice & AI" | "Full-Stack" | "Privacy & Tools" | "Browser Tool";
  summary: string;
  problem: string;
  whatIBuilt: string;
  speedNote: string;
  tradeoff: string;
  highlights: [string, string, string];
  outcomes: string[];
  tools: string[];
  liveUrl?: string;
  githubUrl: string;
  screenshot?: string;
  screenshotAlt?: string;
  featured: boolean;
  // Concept 1: Behind-the-scenes simple data map
  dataMap: PlainDataField[];
  // Concept 2: Plain-language interactive flow nodes
  nodes: PlainNode[];
  // Concept 4: Short readable snippet / rule
  ruleSnippet: {
    label: string;
    lines: string[];
  };
  // Concept 5: Secondary fanned artifact info
  artifactCard: {
    title: string;
    lines: { label: string; value: string }[];
  };
  mobilePreview: {
    title: string;
    items: { name: string; status: string }[];
  };
}

export const plainBio = {
  name: "Mahmud Tella",
  handle: "@mahmudbuilds",
  role: "Software Engineer",
  headline: "I build apps that feel fast and never let you down.",
  intro:
    "I design and build products from start to finish, from clean, fast screens to the quiet rules that keep data accurate and safe.",
  location: "Nigeria · Remote worldwide",
  timezone: "WAT (UTC+1)",
  replyTime: "Usually replies within a day",
  availability: "Open to full-time roles",
  email: "mahxgithub@gmail.com",
  github: "https://github.com/mahmudbuilds",
  twitter: "https://x.com/mahmudbuilds",
  resumePdfUrl: "/Mahmud-Tella-Resume.pdf",
};

export const conceptsMeta: ConceptMeta[] = [
  {
    id: "/1",
    number: "1",
    title: "Product vs. Behind the Scenes",
    shortTitle: "Dual Mode",
    summary:
      "A calm showcase with one toggle in the top bar that smoothly flips the whole page from the finished app to how it works underneath.",
    bestFor: "People who want to see both clean design and smart problem-solving.",
    feel: "Calm, crisp, smooth morph",
  },
  {
    id: "/2",
    number: "2",
    title: "Interactive Project Map",
    shortTitle: "Project Map",
    summary:
      "Every project is drawn as a simple step-by-step path. Click any step to see why it exists and what went wrong that it solves.",
    bestFor: "People who love clear thinking without walls of text.",
    feel: "Visual, quiet, informative",
  },
  {
    id: "/3",
    number: "3",
    title: "Command-First Workspace",
    shortTitle: "Workspace",
    summary:
      "Feels like a fast desktop app with a floating dock and a press-⌘K search bar to filter work, jump to previews, or copy my email instantly.",
    bestFor: "Making a sharp, modern first impression right away.",
    feel: "Fast, tactile, focused",
  },
  {
    id: "/4",
    number: "4",
    title: "Living Ship Log",
    shortTitle: "Ship Log",
    summary:
      "A clean timeline of everything I’ve built and improved. Click any entry to open a tiny working demo right inside the page.",
    bestFor: "Showing steady momentum and letting visitors try ideas live.",
    feel: "Structured, honest, hands-on",
  },
  {
    id: "/5",
    number: "5",
    title: "Artifact Stack",
    shortTitle: "Card Stack",
    summary:
      "Minimal project cards on a quiet canvas. Hover to fan out extra peeks behind each card, then click to open the full story.",
    bestFor: "Standing out while staying tasteful and easy to browse.",
    feel: "Playful, refined, tactile",
  },
];

export const plainProjects: PlainProject[] = [
  {
    id: "rumi",
    title: "Rumi",
    dateLabel: "2026",
    releaseTag: "v1.0",
    status: "Live demo",
    category: "Full-Stack",
    summary:
      "Helps flatmates split electricity, shared Wi-Fi data, and rent without chasing transfer screenshots. The instant the pot reaches 100%, the bill pays itself.",
    problem:
      "Splitting flat bills usually means one person fronts the money, begs roommates on WhatsApp, and scrolls through screenshots to see who paid.",
    whatIBuilt:
      "A shared bill pot that checks meter numbers and landlord accounts upfront, updates live as each share clears, and settles the bill automatically.",
    speedNote: "Updates live for every roommate, settles automatically at 100%",
    tradeoff:
      "Re-checks every payment directly with the payment provider before marking a share paid, adding a brief check so nobody can fake a receipt.",
    highlights: ["Auto-settles bills", "Live shared pot", "Verified accounts"],
    outcomes: [
      "Checks electricity meters, data plans, and landlord bank accounts before anyone sends a naira.",
      "Updates every flatmate's screen in real time and sends polite cooldown-limited reminders on WhatsApp.",
      "Generates downloadable QR links and printable receipts so the whole flat keeps a clean record.",
    ],
    tools: ["Next.js", "TypeScript", "Convex", "Clerk", "Payments"],
    liveUrl: "https://rumi-umber.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/rumi",
    screenshot: "/projects/rumi.png",
    screenshotAlt:
      "Rumi landing page showing Split Bills & Beyond headline, roommate hero portrait, and Shared Electricity pot card",
    featured: true,
    dataMap: [
      {
        group: "Shared pot",
        fields: ["Bill type & target", "Verified meter or bank", "Live payment status"],
        note: "Every flatmate watches the same pot update in real time without refreshing.",
      },
      {
        group: "Households & receipts",
        fields: ["Flatmate invites", "Share reminders", "Verified audit trail"],
        note: "Saved securely so past bills and receipts are always easy to look up.",
      },
    ],
    nodes: [
      {
        id: "rumi-verify",
        step: "Step 1",
        title: "Check bill upfront",
        shortNote: "Verifies the meter number, data bundle, or landlord bank first.",
        why: "Paying into a wrong meter or account number is stressful and slow to fix.",
        edgeCase:
          "Blocks pot creation until the real account or customer name comes back verified.",
        detailTag: "Verified first",
      },
      {
        id: "rumi-pay",
        step: "Step 2",
        title: "Share & collect",
        shortNote: "Gives every flatmate one link and a live pot balance.",
        why: "Replaces messy group-chat transfer screenshots with one trustworthy tracker.",
        edgeCase:
          "Re-checks every webhook directly with the provider so spoofed messages cannot mark a share paid.",
        detailTag: "Live updates",
      },
      {
        id: "rumi-settle",
        step: "Step 3",
        title: "Auto-settle at 100%",
        shortNote: "Buys the token, activates data, or pays the vendor automatically.",
        why: "Nobody should have to remember to pay manually once everyone chipped in.",
        edgeCase:
          "Includes retry handling if the bill provider hiccups and refunds if a pot is canceled.",
        detailTag: "Hands-free",
      },
      {
        id: "rumi-receipt",
        step: "Step 4",
        title: "Receipts & history",
        shortNote: "Saves printable receipts and tracks recurring household bills.",
        why: "Keeps flatmates aligned next month without scrolling old chats.",
        edgeCase:
          "Every action is stamped in an audit log with cooldown limits on payment nudges.",
        detailTag: "Clean record",
      },
    ],
    ruleSnippet: {
      label: "How a bill clears without screenshots",
      lines: [
        "1. Verify the meter number or landlord account before collecting a single naira.",
        "2. Confirm every payment directly with the payment server, then update everyone's screen live.",
        "3. Once the pot hits 100%, settle the bill automatically and share the token or receipt.",
      ],
    },
    artifactCard: {
      title: "Electricity pot check",
      lines: [
        { label: "Meter lookup", value: "Verified before paying" },
        { label: "Webhook check", value: "Re-verified on server" },
        { label: "At 100% funded", value: "20-digit token issued" },
      ],
    },
    mobilePreview: {
      title: "Electricity pot",
      items: [
        { name: "Tobi · ₦4,000", status: "Paid" },
        { name: "Amina · ₦4,000", status: "Paid" },
        { name: "Dayo · ₦4,000", status: "Pending" },
      ],
    },
  },
  {
    id: "vesper",
    title: "Vesper",
    dateLabel: "2025",
    releaseTag: "v2.4",
    status: "Live demo",
    category: "Interface",
    summary:
      "A calm, keyboard-friendly workspace where every menu and note moves smoothly and stays saved on your own device.",
    problem:
      "Most web apps feel slightly sluggish and force you to keep grabbing the mouse for basic actions.",
    whatIBuilt:
      "I built a fast workspace driven by keyboard shortcuts, gentle spring motion, and offline saving right in the browser.",
    speedNote: "Smooth 60 frames per second, zero server wait",
    tradeoff:
      "Kept everything on the user’s device instead of adding cloud sync, trading multi-device access for instant speed and total privacy.",
    highlights: ["Smooth motion", "Keyboard shortcuts", "Works offline"],
    outcomes: [
      "Opens menus and switches views with simple shortcuts so your hands never leave the keyboard.",
      "Keeps motion silky smooth without draining older laptops or making screens jump.",
      "Saves notes directly on your computer so everything is still there when you go offline.",
    ],
    tools: ["React 19", "TypeScript", "Tailwind CSS", "Motion"],
    liveUrl: "https://vesper--ai.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/vesper",
    screenshot: "/projects/vesper.png",
    screenshotAlt:
      "Vesper workspace preview showing the calm hero screen and keyboard command menu",
    featured: true,
    dataMap: [
      {
        group: "Your notes",
        fields: ["Note title", "Written text", "Last edited time"],
        note: "Saved straight inside your browser and never sent anywhere.",
      },
      {
        group: "Preferences",
        fields: ["Theme choice", "Pinned shortcuts", "Open panel"],
        note: "Loaded immediately before you even type a letter.",
      },
    ],
    nodes: [
      {
        id: "vesper-keys",
        step: "Step 1",
        title: "Keyboard input",
        shortNote: "Catches shortcuts anywhere in the app.",
        why: "People working fast shouldn’t have to hunt for a small button with a trackpad.",
        edgeCase:
          "Made sure typing inside a note never accidentally triggers a shortcut meant for switching screens.",
        detailTag: "Instant response",
      },
      {
        id: "vesper-motion",
        step: "Step 2",
        title: "Smooth motion",
        shortNote: "Panels slide into place without flickering.",
        why: "Short, crisp motion shows where a panel came from so your eyes never lose track.",
        edgeCase:
          "Only moves and fades elements on the graphics layer so older laptops stay fast and quiet.",
        detailTag: "60 FPS pacing",
      },
      {
        id: "vesper-state",
        step: "Step 3",
        title: "Smart updates",
        shortNote: "Only redraws the exact part you changed.",
        why: "If typing one letter forces the whole page to redraw, the app starts feeling heavy.",
        edgeCase:
          "Separated quick typing state from bigger layout updates so long notes stay snappy.",
        detailTag: "No stutter",
      },
      {
        id: "vesper-save",
        step: "Step 4",
        title: "Saved locally",
        shortNote: "Stores your work right on your device.",
        why: "No account required and zero loading spinners between sessions.",
        edgeCase:
          "Works seamlessly with no Wi-Fi. Your changes are safe the moment you stop typing.",
        detailTag: "Offline ready",
      },
    ],
    ruleSnippet: {
      label: "How it stays silky smooth",
      lines: [
        "1. Listen for shortcut keys only when you aren't typing inside a text box.",
        "2. Slide panels using lightweight position shifts instead of resizing the whole page.",
        "3. Save every edit locally so the next visit opens instantly with zero loading screen.",
      ],
    },
    artifactCard: {
      title: "Responsiveness check",
      lines: [
        { label: "Frame smoothness", value: "Steady 60 FPS" },
        { label: "Offline access", value: "Always saved locally" },
        { label: "Account needed", value: "No sign-up required" },
      ],
    },
    mobilePreview: {
      title: "Quick actions",
      items: [
        { name: "New note", status: "N" },
        { name: "Search notes", status: "⌘ K" },
        { name: "Toggle theme", status: "T" },
      ],
    },
  },
  {
    id: "resonance",
    title: "Resonance",
    dateLabel: "2025",
    releaseTag: "v1.6",
    status: "Live demo",
    category: "Voice & AI",
    summary:
      "Turns written scripts into natural spoken audio and custom voices in over 9 languages without dropping requests during busy moments.",
    problem:
      "Voice tools often cut out or fail right when you hit generate if the voice service hits a limit.",
    whatIBuilt:
      "A clean studio where you write a script, record a short voice sample, preview the sound wave, and get dependable audio backed by automatic fallback lines.",
    speedNote: "Automatic backup switching when a line gets busy",
    tradeoff:
      "Checks and tracks usage on the server before starting a job. Slightly stricter, and it keeps balances honest.",
    highlights: ["9+ languages", "Automatic backups", "Live balance"],
    outcomes: [
      "Records a custom voice from a quick mic clip or uploaded file and lets you play it back on a clean sound wave.",
      "Switches automatically to a healthy backup key if the first voice line hits a limit, so exports finish smoothly.",
      "Counts every character accurately on the server so your balance updates live and stays fair.",
    ],
    tools: ["Next.js", "TypeScript", "Convex", "Clerk", "Audio"],
    liveUrl: "https://tryresonance.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/resonance",
    screenshot: "/projects/resonance.png",
    screenshotAlt:
      "Resonance voice studio showing the script box, speaker picker, and sound wave player",
    featured: true,
    dataMap: [
      {
        group: "Voice profiles",
        fields: ["Speaker name", "Language", "Saved sample clip"],
        note: "Kept ready so a backup line can recreate the voice seamlessly.",
      },
      {
        group: "Usage balance",
        fields: ["Remaining credits", "Characters used", "Recent jobs"],
        note: "Updated live on the server after each finished audio clip.",
      },
    ],
    nodes: [
      {
        id: "res-studio",
        step: "Step 1",
        title: "Script studio",
        shortNote: "Write text, pick a tone, or record a clip.",
        why: "Makes creating clear narration feel as simple as typing a short message.",
        edgeCase:
          "Lets you scrub back and forth along the finished sound wave before deciding to download.",
        detailTag: "9+ languages",
      },
      {
        id: "res-check",
        step: "Step 2",
        title: "Sign-in & balance",
        shortNote: "Verifies who you are and checks credits.",
        why: "Prevents accidental double-charges or unauthorized audio runs.",
        edgeCase:
          "Happens on the server before calling the voice engine so no one can bypass limits.",
        detailTag: "Protected",
      },
      {
        id: "res-backup",
        step: "Step 3",
        title: "Backup switching",
        shortNote: "Swaps keys quietly if one gets busy.",
        why: "Third-party voice services have strict traffic limits that break naive apps.",
        edgeCase:
          "If a backup key is used, the app automatically re-sends your saved sample clip so your custom voice keeps working.",
        detailTag: "Zero failed runs",
      },
      {
        id: "res-audio",
        step: "Step 4",
        title: "Audio & wave",
        shortNote: "Saves the clip and updates your balance.",
        why: "Your finished recordings stay organized and ready to replay anytime.",
        edgeCase:
          "Balance updates appear right away across open tabs without refreshing the page.",
        detailTag: "Live updates",
      },
    ],
    ruleSnippet: {
      label: "How backup switching works",
      lines: [
        "1. Try creating the voice clip on the main connection.",
        "2. If that connection hits a busy limit, pause and quietly switch to a healthy backup.",
        "3. Recreate custom voices from the saved sample clip so the listener never notices.",
      ],
    },
    artifactCard: {
      title: "Reliability summary",
      lines: [
        { label: "Languages", value: "9+ natural voices" },
        { label: "Traffic spikes", value: "Auto backup retry" },
        { label: "Usage count", value: "Verified on server" },
      ],
    },
    mobilePreview: {
      title: "Voice studio",
      items: [
        { name: "Nadia · English", status: "Ready" },
        { name: "Tomas · Spanish", status: "Ready" },
        { name: "Custom clip", status: "Saved" },
      ],
    },
  },
  {
    id: "inventry",
    title: "Inventry",
    dateLabel: "2024",
    releaseTag: "v1.4",
    status: "Live demo",
    category: "Full-Stack",
    summary:
      "Tracks stock across multiple warehouses and makes sure two shoppers can never buy the exact same last item.",
    problem:
      "When two orders arrive at the exact same second, basic apps subtract from an outdated count and accidentally sell stock they don’t have.",
    whatIBuilt:
      "A warehouse platform with clear staff roles and a strict single-file checkout line so stock numbers are always accurate.",
    speedNote: "Two orders at once? One succeeds, one politely stops",
    tradeoff:
      "Adds a brief pause when two people buy the same item at once, so stock counts stay accurate every time.",
    highlights: ["Never oversells", "3 staff roles", "Full history"],
    outcomes: [
      "Locks the item count for a split second during checkout so stock never drops below zero.",
      "Separates what Admins, Managers, and Staff can edit so mistakes stay rare.",
      "Alerts teams automatically when a warehouse runs low on popular items.",
    ],
    tools: ["Next.js", "TypeScript", "Python", "Django REST", "PostgreSQL"],
    liveUrl: "https://inventry-roan.vercel.app",
    githubUrl: "https://github.com/mahmudbuilds/inventry",
    featured: true,
    dataMap: [
      {
        group: "Warehouses & items",
        fields: ["Item name", "Warehouse location", "Exact count"],
        note: "Every change goes through a single locked step so numbers stay honest.",
      },
      {
        group: "Team & order history",
        fields: ["Staff role", "Who moved stock", "Timestamp & result"],
        note: "Shows a complete trail of every order and restock.",
      },
    ],
    nodes: [
      {
        id: "inv-client",
        step: "Step 1",
        title: "Staff dashboard",
        shortNote: "Shows only the buttons your role can use.",
        why: "Keeping screens uncluttered helps busy warehouse teams move faster with fewer errors.",
        edgeCase:
          "Admins can manage all locations, managers adjust stock, and staff focus on fulfilling orders.",
        detailTag: "3 clear roles",
      },
      {
        id: "inv-api",
        step: "Step 2",
        title: "Permission check",
        shortNote: "Confirms every request before touching stock.",
        why: "Even if someone tries to skip the screen and send a direct request, the rules still hold.",
        edgeCase:
          "Every staff action is checked against their signed-in role before anything changes.",
        detailTag: "Locked down",
      },
      {
        id: "inv-lock",
        step: "Step 3",
        title: "Single-file queue",
        shortNote: "Handles one order at a time on the last unit.",
        why: "Stops two shoppers from both being told they got the final item in stock.",
        edgeCase:
          "Order A finishes and sets stock to 0; Order B wakes up, sees 0 left, and gets a clear sold-out reply.",
        detailTag: "Zero overselling",
      },
      {
        id: "inv-db",
        step: "Step 4",
        title: "Saved history",
        shortNote: "Records the final count and who ordered it.",
        why: "If a shipment looks off later, managers can trace every single move in seconds.",
        edgeCase:
          "Low-stock alerts trigger right from the updated total so reorders aren't missed.",
        detailTag: "Full trail",
      },
    ],
    ruleSnippet: {
      label: "What happens when 2 orders hit the last item",
      lines: [
        "1. Order A and Order B arrive at the exact same moment.",
        "2. The database holds the item briefly for Order A, lowers stock from 1 to 0, and confirms it.",
        "3. Order B checks next, sees 0 remaining, and replies cleanly: 'Out of stock.'",
      ],
    },
    artifactCard: {
      title: "Stock safety test",
      lines: [
        { label: "Order A (qty: 1)", value: "Approved · stock now 0" },
        { label: "Order B (same instant)", value: "Stopped · out of stock" },
        { label: "Final stock count", value: "0 (never negative)" },
      ],
    },
    mobilePreview: {
      title: "Warehouse status",
      items: [
        { name: "Wireless Headset", status: "14 left" },
        { name: "USB-C Dock", status: "Low: 2" },
        { name: "Desk Stand", status: "Sold out" },
      ],
    },
  },
  {
    id: "resumind",
    title: "ResuMind",
    dateLabel: "2024",
    releaseTag: "v1.2",
    status: "Open source",
    category: "Privacy & Tools",
    summary:
      "Checks how well a resume matches a job post right inside your browser. Your personal details are never uploaded.",
    problem:
      "Uploading a resume with your phone number, address, and work history to unknown websites feels uncomfortable.",
    whatIBuilt:
      "A resume checker that reads two-column PDFs cleanly on your own device and highlights missing skills immediately.",
    speedNote: "Instant results with zero file uploads",
    tradeoff:
      "Runs completely in the browser instead of on a server, keeping private files on your own machine.",
    highlights: ["Nothing uploaded", "Reads 2 columns", "Instant score"],
    outcomes: [
      "Keeps your resume off external servers. Close the tab and every trace disappears.",
      "Reads side-by-side columns in the natural human order instead of jumbling lines together.",
      "Shows missing words from a job post side by side so you know what to tighten up.",
    ],
    tools: ["React Router 7", "TypeScript", "Vite", "PDF Reader"],
    githubUrl: "https://github.com/mahmudbuilds/ResuMind",
    featured: false,
    dataMap: [
      {
        group: "Your PDF",
        fields: ["Text positions", "Left & right columns", "Clean reading order"],
        note: "Read briefly in memory and cleared the second you close the page.",
      },
      {
        group: "Match report",
        fields: ["Skills found", "Missing keywords", "Layout tips"],
        note: "Built on the spot with zero network trips.",
      },
    ],
    nodes: [
      {
        id: "rm-drop",
        step: "Step 1",
        title: "Open PDF locally",
        shortNote: "Stays right on your computer or phone.",
        why: "Your contact details and career history shouldn't need to travel over the internet.",
        edgeCase:
          "No upload bar, no saved copy, and no account needed to run a check.",
        detailTag: "100% private",
      },
      {
        id: "rm-cols",
        step: "Step 2",
        title: "Fix column order",
        shortNote: "Groups left and right sides separately.",
        why: "Basic PDF readers jump straight across the page and mash unrelated sentences together.",
        edgeCase:
          "Reads each text block’s position first so two-column resumes read top-to-bottom naturally.",
        detailTag: "Accurate text",
      },
      {
        id: "rm-match",
        step: "Step 3",
        title: "Compare to job",
        shortNote: "Finds overlaps and missing skills.",
        why: "Turns a long job description into a simple checklist you can act on right away.",
        edgeCase:
          "Gives clear, instant feedback without waiting for a server to respond.",
        detailTag: "Instant",
      },
      {
        id: "rm-wipe",
        step: "Step 4",
        title: "Clear on close",
        shortNote: "Leaves nothing behind.",
        why: "Privacy works best when there is simply no stored data to leak.",
        edgeCase:
          "Refreshing or closing the tab wipes the document completely from memory.",
        detailTag: "Zero storage",
      },
    ],
    ruleSnippet: {
      label: "Why two-column resumes usually break",
      lines: [
        "Default reader: grabs line 1 left + line 1 right as one jumbled sentence.",
        "ResuMind: groups text into columns by position first, then reads each column cleanly.",
        "Result: accurate keyword matching while your file never leaves your device.",
      ],
    },
    artifactCard: {
      title: "Privacy promise",
      lines: [
        { label: "Uploaded to server", value: "Never (0 bytes)" },
        { label: "Stored after closing", value: "Nothing kept" },
        { label: "Two-column PDFs", value: "Read in proper order" },
      ],
    },
    mobilePreview: {
      title: "Resume check",
      items: [
        { name: "Contact info", status: "Private" },
        { name: "Reading order", status: "Fixed" },
        { name: "Job match", status: "88%" },
      ],
    },
  },
  {
    id: "flow-batch-automator",
    title: "Flow Batch Automator",
    dateLabel: "2024",
    releaseTag: "v1.0",
    status: "Open source",
    category: "Browser Tool",
    summary:
      "Runs a whole list of image and video prompts automatically and saves full-quality files straight into a folder you pick.",
    problem:
      "Creating dozens of high-res assets meant sitting at the screen and clicking 'Save As' over and over.",
    whatIBuilt:
      "A neat browser side panel that moves through your prompt queue one by one and saves finished files directly to your chosen folder.",
    speedNote: "Zero repetitive download pop-ups",
    tradeoff:
      "You pick one folder up front, and then dozens of full-size files save hands-free with clean names.",
    highlights: ["Zero pop-ups", "Full 2K/4K files", "Clean side panel"],
    outcomes: [
      "Saves full-quality images and videos straight into your folder without overwriting duplicates.",
      "Lives inside its own isolated side panel so updates to the website never break its layout.",
      "Remembers your queue and chosen folder so you can pause and resume later.",
    ],
    tools: ["JavaScript", "Chrome Extension", "Local Folders", "Browser Storage"],
    githubUrl: "https://github.com/mahmudbuilds/flow-batch-automator",
    featured: false,
    dataMap: [
      {
        group: "Prompt queue",
        fields: ["List of prompts", "Status per item", "Retry info"],
        note: "Saved in your browser so closing a window doesn't lose your list.",
      },
      {
        group: "Chosen folder",
        fields: ["Folder permission", "File name counter", "Saved media"],
        note: "Only writes inside the exact folder you approve.",
      },
    ],
    nodes: [
      {
        id: "fb-panel",
        step: "Step 1",
        title: "Side panel",
        shortNote: "Paste your list and pick a folder once.",
        why: "Sits neatly beside the main page without getting tangled in the website's own styling.",
        edgeCase:
          "Completely isolated so future changes to the host site won't break the controls.",
        detailTag: "Stays tidy",
      },
      {
        id: "fb-queue",
        step: "Step 2",
        title: "Auto queue",
        shortNote: "Sends the next prompt when the last finishes.",
        why: "Turns repetitive babysitting into a single click so you can focus on real work.",
        edgeCase:
          "Watches the page for real completion signals before starting the next item.",
        detailTag: "Hands-free",
      },
      {
        id: "fb-grab",
        step: "Step 3",
        title: "Full-quality grab",
        shortNote: "Captures crisp 2K/4K originals directly.",
        why: "Avoids compressed thumbnails or manual right-click saving.",
        edgeCase:
          "Renames matching filenames automatically so nothing gets overwritten by accident.",
        detailTag: "Original size",
      },
      {
        id: "fb-save",
        step: "Step 4",
        title: "Direct to folder",
        shortNote: "Writes files straight into your approved folder.",
        why: "No endless 'Save As' pop-ups clogging up the screen.",
        edgeCase:
          "Strictly respects browser permissions. It can only see the one folder you chose.",
        detailTag: "User approved",
      },
    ],
    ruleSnippet: {
      label: "How a batch finishes hands-free",
      lines: [
        "1. Pick one destination folder once and paste your list of prompts.",
        "2. The extension submits each job, waits until it actually finishes, and grabs the full file.",
        "3. Saves cleanly with a unique name, with no pop-ups and no overwritten files.",
      ],
    },
    artifactCard: {
      title: "Batch run summary",
      lines: [
        { label: "Quality saved", value: "Full 2K / 4K" },
        { label: "Save pop-ups", value: "None" },
        { label: "Folder access", value: "Only your chosen folder" },
      ],
    },
    mobilePreview: {
      title: "Saved queue",
      items: [
        { name: "01_studio_scene.png", status: "Saved" },
        { name: "02_product_angle.png", status: "Saved" },
        { name: "03_warm_light.png", status: "Next" },
      ],
    },
  },
];

export const plainSkills = [
  {
    group: "What people see",
    summary: "Fast, calm screens that work smoothly on phones and laptops.",
    items: ["TypeScript", "React 19", "Next.js", "Tailwind CSS"],
  },
  {
    group: "Behind the scenes",
    summary: "Reliable data, clear user roles, and steady backups under pressure.",
    items: ["Python", "Django REST", "PostgreSQL", "Convex"],
  },
  {
    group: "Everyday tools",
    summary: "Browser extensions, safe sign-in, and fast worldwide hosting.",
    items: ["Node.js", "Sign-in & Roles", "Chrome Extensions", "Vercel"],
  },
];

export const plainTimeline = [
  {
    date: "2023 – Present",
    title: "Independent Software Engineer",
    summary:
      "Designing and shipping complete web apps and browser tools, from first screen sketch to the rules protecting people's data.",
    notes: [
      "Built reliable store and warehouse backends that keep counts exact even when orders arrive together.",
      "Created smooth voice and workspace apps with automatic backup switching and zero clutter.",
      "Shipped privacy-first browser tools that run right on your own computer without uploading personal files.",
    ],
  },
];

export const plainStory = {
  heading: "About me",
  lead: "I started building software in 2023 because I enjoy turning everyday annoyances into simple, reliable tools.",
  paragraphs: [
    "My name is Mahmud Tella (@mahmudbuilds). I live in Nigeria and work remotely with teams anywhere. Over the past couple of years, I have published 27 public repositories on GitHub and shipped full web apps from scratch.",
    "I like working on both the screen people see and the rules behind it. Good design feels broken if data gets lost, and reliable servers do not help if the app is confusing to use. Most of my projects solve real problems like keeping stock accurate, making voice tools reliable, checking resumes privately, and removing repetitive download pop-ups.",
  ],
  chapters: [
    {
      period: "2023",
      title: "Started building in public",
      detail:
        "Joined GitHub and learned full-stack fundamentals by shipping real apps.",
    },
    {
      period: "2024",
      title: "Reliable apps and privacy tools",
      detail:
        "Built Inventry for accurate stock tracking, ResuMind for private resume checks, and Flow Batch Automator for hands-free saving.",
    },
    {
      period: "2025 to now",
      title: "Real-time apps and calm interfaces",
      detail:
        "Shipped Rumi, Resonance, and Vesper. Currently open to full-time software roles.",
    },
  ],
};

export const plainNow = [
  { label: "Status", value: "Open to full-time roles" },
  { label: "Based in", value: "Nigeria · WAT (UTC+1)" },
  { label: "Works with", value: "Remote teams worldwide" },
  { label: "GitHub", value: "27 public repositories" },
  { label: "Reply time", value: "Usually within 24 hours" },
];

export const plainPrinciples = [
  {
    title: "Put important rules where nothing can skip them",
    productView:
      "Apps should feel predictable even when dozens of people click at the exact same second.",
    systemsView:
      "Checking stock on the screen isn't enough. The database itself enforces the rule so counts never go negative.",
    proof: "Inventry",
    proofUrl: "https://github.com/mahmudbuilds/inventry",
  },
  {
    title: "Plan for bad days, not just smooth ones",
    productView:
      "When a background service gets busy, people shouldn’t lose their work or stare at an error.",
    systemsView:
      "I build automatic retries and backup keys from day one so voice exports finish cleanly during spikes.",
    proof: "Resonance",
    proofUrl: "https://github.com/mahmudbuilds/resonance",
  },
  {
    title: "Only send data to a server when it helps",
    productView:
      "Tools feel faster and safer when your private files stay on your own computer.",
    systemsView:
      "Running PDF parsing and note storage in the browser cuts wait times, hosting cost, and privacy risk.",
    proof: "ResuMind & Vesper",
    proofUrl: "https://github.com/mahmudbuilds/ResuMind",
  },
];

export interface StackTool {
  name: string;
  plainRole: string;
  usedIn: string;
  systemsNote: string;
}

export interface StackGroup {
  title: string;
  subtitle: string;
  tools: StackTool[];
}

export const plainStackGroups: StackGroup[] = [
  {
    title: "Screens & interactions",
    subtitle: "What visitors actually see, tap, and feel.",
    tools: [
      {
        name: "TypeScript",
        plainRole: "Catches mistakes early so features stay dependable as apps grow.",
        usedIn: "All projects",
        systemsNote: "Shared types between screens and servers prevent mismatched data.",
      },
      {
        name: "React 19",
        plainRole: "Builds clean, responsive screens that update only what changed.",
        usedIn: "Rumi, Vesper, Resonance, Inventry",
        systemsNote: "Isolates fast UI state so typing and panel slides stay smooth.",
      },
      {
        name: "Next.js",
        plainRole: "Powers fast multi-page apps with smooth navigation.",
        usedIn: "Rumi, Resonance, Inventry",
        systemsNote: "Separates public pages, protected account routes, and server actions.",
      },
      {
        name: "Tailwind CSS & Motion",
        plainRole: "Keeps spacing crisp, light/dark themes consistent, and movement natural.",
        usedIn: "Rumi, Vesper, this portfolio",
        systemsNote: "Uses GPU-friendly transforms and springs for steady 60 FPS pacing.",
      },
    ],
  },
  {
    title: "Behind the scenes & data",
    subtitle: "Quiet rules that store information safely and keep apps up.",
    tools: [
      {
        name: "Python & Django REST",
        plainRole: "Handles logins, staff permissions, and clear business rules.",
        usedIn: "Inventry",
        systemsNote: "Validates every request and separates Admin, Manager, and Staff access.",
      },
      {
        name: "PostgreSQL",
        plainRole: "Stores structured data like products, orders, and full history.",
        usedIn: "Inventry",
        systemsNote: "Atomic row-level locking serializes competing orders to prevent overselling.",
      },
      {
        name: "Convex",
        plainRole: "Updates live screens immediately whenever data or balances change.",
        usedIn: "Rumi, Resonance",
        systemsNote: "Reactive queries, server-side credit checks, and multi-key retry actions.",
      },
      {
        name: "Node.js",
        plainRole: "Runs build scripts, helper tooling, and server-side tasks.",
        usedIn: "Web apps & tooling",
        systemsNote: "Powers fast static prerendering and API integrations.",
      },
    ],
  },
  {
    title: "Safety, browser tools & shipping",
    subtitle: "Everything that protects users and gets products online.",
    tools: [
      {
        name: "Sign-in & Permissions",
        plainRole: "Makes sure people only see and change what belongs to them.",
        usedIn: "Rumi, Resonance (Clerk), Inventry",
        systemsNote: "Route protection and server-checked roles on every sensitive action.",
      },
      {
        name: "Chrome Extensions",
        plainRole: "Builds handy tools that run right beside the sites you use.",
        usedIn: "Flow Batch Automator",
        systemsNote: "Isolated side panel, queue state, and user-approved direct folder saving.",
      },
      {
        name: "Local Storage & PDF Tools",
        plainRole: "Lets apps work offline and read files without uploading them.",
        usedIn: "Vesper, ResuMind",
        systemsNote: "Coordinate-aware PDF reading in memory and persistent local preferences.",
      },
      {
        name: "Git, GitHub & Vercel",
        plainRole: "Tracks every change safely and deploys updates quickly worldwide.",
        usedIn: "All projects",
        systemsNote: "Static prerendering, edge caching, and clean continuous deploys.",
      },
    ],
  },
];
