import type { ComponentType } from "react";
import { plainProjects, type PlainProject } from "../../data/conceptsData";

export interface Floor {
  id: PlainProject["id"];
  level: string;
  project: PlainProject;
  Room?: ComponentType;
}

/** Top floor first, which is the order the lift visits them. */
const ORDER: PlainProject["id"][] = [
  "rumi", "vesper", "resonance", "inventry", "flow-batch-automator", "resumind",
];

export const FLOORS: Floor[] = ORDER.map((id, i) => ({
  id,
  level: String(ORDER.length - i),
  project: plainProjects.find((p) => p.id === id)!,
}));
