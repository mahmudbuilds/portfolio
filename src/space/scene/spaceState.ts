export interface SpaceSceneState {
  /** Normalized document scroll progress from 0 (top) to 1 (bottom). */
  scrollProgress: number;
  /** Index of the currently focused project (0..5), or -1 when outside the work section. */
  activeProjectIndex: number;
  /** Normalized pointer coordinates (-1..1) for subtle camera parallax. */
  pointerX: number;
  pointerY: number;
}

export function createInitialSceneState(): SpaceSceneState {
  return {
    scrollProgress: 0,
    activeProjectIndex: -1,
    pointerX: 0,
    pointerY: 0,
  };
}
