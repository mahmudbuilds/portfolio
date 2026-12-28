import type { ComponentType } from "react";
import { plainProjects, type PlainProject } from "../../data/conceptsData";
import { BillRoom } from "./rooms/BillRoom";
import { KeyRoom } from "./rooms/KeyRoom";
import { StudioRoom } from "./rooms/StudioRoom";
import { StockRoom } from "./rooms/StockRoom";
import { BeltRoom } from "./rooms/BeltRoom";
import { ReadingRoom } from "./rooms/ReadingRoom";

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

const ROOMS: Partial<Record<PlainProject["id"], ComponentType>> = {
  rumi: BillRoom,
  vesper: KeyRoom,
  resonance: StudioRoom,
  inventry: StockRoom,
  "flow-batch-automator": BeltRoom,
  resumind: ReadingRoom,
};

export const FLOORS: Floor[] = ORDER.map((id, i) => ({
  id,
  level: String(ORDER.length - i),
  project: plainProjects.find((p) => p.id === id)!,
  Room: ROOMS[id],
}));
