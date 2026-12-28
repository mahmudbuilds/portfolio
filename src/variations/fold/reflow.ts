import { flushSync } from "react-dom";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Changes the text, then plays every visible word from where it was to where it
 * now is. Words that jumped to a far part of another line fade in instead of
 * flying across the page.
 */
export function reflow(root: HTMLElement, change: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    flushSync(change);
    return;
  }

  const margin = window.innerHeight * 0.4;
  const near = (rect: DOMRect) => rect.bottom > -margin && rect.top < window.innerHeight + margin;
  const pieces = () => root.querySelectorAll<HTMLElement>("[data-k]");

  const before = new Map<string, { rect: DOMRect; node: HTMLElement }>();
  for (const node of pieces()) before.set(node.dataset.k!, { rect: node.getBoundingClientRect(), node });
  const scroll = window.scrollY;

  flushSync(change);
  for (const node of pieces()) node.getAnimations().forEach((animation) => animation.cancel());

  const shift = window.scrollY - scroll;
  const width = root.clientWidth;
  const moves: (() => void)[] = [];
  let fresh = 0;
  for (const node of pieces()) {
    const key = node.dataset.k!;
    const old = before.get(key)?.rect;
    before.delete(key);
    const rect = node.getBoundingClientRect();
    if (!near(rect) && !(old && near(old))) continue;

    if (!old) {
      const delay = 90 + Math.min(fresh++ * 13, 900);
      moves.push(() => {
        const picture = node.classList.contains("shot");
        node.animate(
          picture
            ? [{ clipPath: "inset(0 100% 0 0 round 12px)" }, { clipPath: "inset(0 round 12px)" }]
            : [
                { opacity: 0, transform: "translateY(0.45em) rotate(1.5deg)" },
                { opacity: 1, transform: "none" },
              ],
          { duration: picture ? 1000 : 620, delay, easing: EASE, fill: "backwards" }
        );
      });
      continue;
    }

    const dx = old.left - rect.left;
    const dy = old.top - rect.top - shift;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
    const far = Math.abs(dx) > width * 0.3;
    const from = far ? `translate(0, ${dy * 0.35}px)` : `translate(${dx}px, ${dy}px)`;
    moves.push(() => {
      node.animate(
        [
          { transform: from, opacity: far ? 0 : 1 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 820, easing: EASE }
      );
    });
  }

  // Whatever is left was folded away. Leave a copy behind to fade.
  const ghosts = document.createElement("div");
  ghosts.className = "ghosts";
  ghosts.setAttribute("aria-hidden", "true");
  for (const { rect, node } of before.values()) {
    if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
    const ghost = node.cloneNode(true) as HTMLElement;
    ghost.removeAttribute("data-k");
    ghost.style.cssText += `;position:absolute;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
    ghosts.append(ghost);
  }
  if (ghosts.childElementCount) {
    root.append(ghosts);
    ghosts.animate([{ opacity: 0.8 }, { opacity: 0 }], { duration: 240, easing: "ease-out" }).onfinish = () =>
      ghosts.remove();
  }

  moves.forEach((play) => play());
}
