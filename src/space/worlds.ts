import type { PlainProject } from "../data/conceptsData";

export interface World {
  id: PlainProject["id"];
  /** Surface recipe used by the texture baker (see scene/bake.ts). */
  surface: number;
  /** Planet radius in scene units. */
  radius: number;
  /** Distance from the sun, and where on that orbit the planet sits (degrees). */
  orbit: number;
  angle: number;
  height: number;
  /** Axial tilt in radians and spin speed in radians per second. */
  tilt: number;
  spin: number;
  /** Angle between the sun and the docked camera. Above 90 shows a crescent. */
  phase: number;
  elevation: number;
  /** Side of the screen the planet takes on wide layouts. */
  side: 1 | -1;
  /** UI accent, and the scattering colour of the atmosphere. */
  accent: string;
  atmosphere: [number, number, number];
  atmosphereStrength: number;
  kind: string;
  /** Why the planet looks the way it does. */
  reason: string;
}

/** Same order as plainProjects. */
export const worlds: World[] = [
  {
    id: "rumi",
    surface: 0,
    radius: 1.7,
    orbit: 17,
    angle: 118,
    height: 0.4,
    tilt: 0.38,
    spin: 0.035,
    phase: 84,
    elevation: 0.2,
    side: 1,
    accent: "#8fd6ff",
    atmosphere: [0.32, 0.62, 1.0],
    atmosphereStrength: 0.85,
    kind: "Ocean world, three moons",
    reason:
      "Three moons share one planet, the way flatmates share one bill. The lights on the night side stay on because everybody paid.",
  },
  {
    id: "vesper",
    surface: 1,
    radius: 1.45,
    orbit: 25,
    angle: 82,
    height: -0.6,
    tilt: 0.12,
    spin: 0.02,
    phase: -112,
    elevation: 0.12,
    side: -1,
    accent: "#ffd9a0",
    atmosphere: [1.0, 0.72, 0.42],
    atmosphereStrength: 1.25,
    kind: "Cloud world, always at dusk",
    reason:
      "Vesper is the old name for Venus as the evening star, so this one hangs in permanent dusk. Slow cloud, no moons, nothing asking for your attention.",
  },
  {
    id: "resonance",
    surface: 2,
    radius: 2.5,
    orbit: 36,
    angle: 52,
    height: 1.2,
    tilt: 0.42,
    spin: 0.06,
    phase: 58,
    elevation: 0.3,
    side: 1,
    accent: "#ffb3a7",
    atmosphere: [0.95, 0.6, 0.58],
    atmosphereStrength: 0.7,
    kind: "Gas giant, ringed",
    reason:
      "Watch the rings. They move like a voice waveform, because this planet turns text into speech.",
  },
  {
    id: "inventry",
    surface: 3,
    radius: 1.55,
    orbit: 45,
    angle: 84,
    height: -0.8,
    tilt: 0.3,
    spin: 0.03,
    phase: -62,
    elevation: 0.24,
    side: -1,
    accent: "#ff9d6b",
    atmosphere: [0.95, 0.52, 0.32],
    atmosphereStrength: 0.6,
    kind: "Desert world, busy port",
    reason:
      "Cargo circles in single file. Two orders for the last unit wait in the same line, and only one of them gets it.",
  },
  {
    id: "resumind",
    surface: 4,
    radius: 1.4,
    orbit: 53,
    angle: 101,
    height: 0.6,
    tilt: 0.2,
    spin: 0.025,
    phase: 66,
    elevation: 0.16,
    side: 1,
    accent: "#c9efff",
    atmosphere: [0.62, 0.85, 1.0],
    atmosphereStrength: 0.55,
    kind: "Ice world, sealed",
    reason:
      "There is nothing in orbit here because nothing leaves the surface. Your resume gets read on your own device and stays there.",
  },
  {
    id: "flow-batch-automator",
    surface: 5,
    radius: 1.5,
    orbit: 62,
    angle: 84,
    height: -0.4,
    tilt: 0.34,
    spin: 0.03,
    phase: -78,
    elevation: 0.22,
    side: -1,
    accent: "#ff7a45",
    atmosphere: [1.0, 0.34, 0.12],
    atmosphereStrength: 0.65,
    kind: "Volcanic world, always working",
    reason:
      "Finished frames spiral down one after another and land in the same spot, which is the folder you picked.",
  },
];

export const STOP = {
  hero: 0,
  firstWorld: 1,
  rules: 7,
  about: 8,
  stack: 9,
  contact: 10,
} as const;

/** Everything on the flight path, in scroll order. */
export const stops: { id: string; label: string; color: string }[] = [
  { id: "top", label: "Mahmud Tella", color: "#fff1d6" },
  { id: "rumi", label: "Rumi", color: worlds[0].accent },
  { id: "vesper", label: "Vesper", color: worlds[1].accent },
  { id: "resonance", label: "Resonance", color: worlds[2].accent },
  { id: "inventry", label: "Inventry", color: worlds[3].accent },
  { id: "resumind", label: "ResuMind", color: worlds[4].accent },
  { id: "flow-batch-automator", label: "Flow Batch Automator", color: worlds[5].accent },
  { id: "principles", label: "Rules I build by", color: "#c8bfb2" },
  { id: "about", label: "About", color: "#ffffff" },
  { id: "stack", label: "Star chart", color: "#ffffff" },
  { id: "contact", label: "Contact", color: "#ffc48a" },
];
