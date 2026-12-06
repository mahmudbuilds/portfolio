export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export const SNAPPY_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 34,
  mass: 0.75,
};

export const SETTLE_SPRING = {
  type: "spring" as const,
  stiffness: 290,
  damping: 28,
  mass: 0.85,
};
