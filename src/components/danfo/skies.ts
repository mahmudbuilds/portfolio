export type Sky = "morning" | "day" | "evening" | "night";

export const SKIES: { id: Sky; label: string }[] = [
  { id: "morning", label: "Morning" },
  { id: "day", label: "Day" },
  { id: "evening", label: "Evening" },
  { id: "night", label: "Night" },
];

/** Maps an "HH:MM" Lagos time to the sky over the hero. Prerendered pages get day. */
export function skyForTime(time: string | null): Sky {
  if (!time) return "day";
  const hour = Number(time.slice(0, 2));
  if (hour >= 5 && hour < 10) return "morning";
  if (hour >= 10 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}
