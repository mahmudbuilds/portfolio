import { plainProjects, type PlainProject } from "../../data/conceptsData";

export type KeyId = PlainProject["id"] | "me" | "mail";

export interface PadKey {
  id: KeyId;
  name: string;
  project?: PlainProject;
}

const project = (id: PlainProject["id"], name?: string): PadKey => {
  const found = plainProjects.find((p) => p.id === id)!;
  return { id, name: name ?? found.title, project: found };
};

/** Left to right, top row then bottom row. The number keys 1 to 8 match. */
export const KEYS: PadKey[] = [
  project("rumi"),
  project("vesper"),
  project("resonance"),
  project("inventry"),
  project("resumind"),
  project("flow-batch-automator", "Flow"),
  { id: "me", name: "About" },
  { id: "mail", name: "Contact" },
];
