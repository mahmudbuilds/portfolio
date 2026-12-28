import type { ReactNode } from "react";

interface RoomProps {
  /** What the button does right now. */
  action: string;
  onAction: () => void;
  hint: string;
  /** Turns the whole floor over to its second colour scheme. */
  on?: boolean;
  children: ReactNode;
}

/** A drawn room, 800 by 620, standing on the floor, with one button on its wall. */
export function Room({ action, onAction, hint, on, children }: RoomProps) {
  return (
    <div className="room" data-on={on || undefined}>
      <div className="control">
        <button type="button" onClick={onAction}>
          {action}
        </button>
        <p>{hint}</p>
      </div>
      <svg viewBox="0 0 800 620" aria-hidden="true">
        {children}
      </svg>
    </div>
  );
}
