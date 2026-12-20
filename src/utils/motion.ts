export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

// Signature snappy spring tuned for immediate, tactile response
export const SNAPPY_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 30,
  mass: 0.85,
};

// Tighter spring for small pills, toggles, and command palette rows
export const TIGHT_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.72,
};

// Physical spring for fanning cards and modal morphs
export const STACK_SPRING = {
  type: "spring" as const,
  stiffness: 290,
  damping: 26,
  mass: 0.9,
};

export const SETTLE_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.85,
};
