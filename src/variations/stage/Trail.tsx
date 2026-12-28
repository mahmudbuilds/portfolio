import { useEffect, useRef } from "react";

const SHOTS = ["rumi", "vesper", "resonance", "inventry"];
const POOL = 12;
/** Distance the pointer travels between two pictures, as a share of page width. */
const GAP = 0.075;

/**
 * Leaves project screenshots behind the pointer in the opening screen. Until
 * somebody moves a pointer over it, the trail draws a slow loop by itself.
 */
export function Trail() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = ref.current!;
    const area = box.parentElement!;
    const pictures = [...box.querySelectorAll("img")];
    let next = 0;
    let lastX = -1e4;
    let lastY = -1e4;
    let movedAt = -1e4;
    let frameId = 0;

    const drop = (x: number, y: number) => {
      const dx = x - lastX;
      const dy = y - lastY;
      if (Math.hypot(dx, dy) < box.clientWidth * GAP + 24) return;
      const fresh = lastX < -1e3;
      lastX = x;
      lastY = y;
      const picture = pictures[next % POOL];
      picture.style.zIndex = String(next++);
      const place = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      const drift = fresh ? place : `translate(${x + dx * 0.5}px, ${y + dy * 0.5}px) translate(-50%, -50%)`;
      picture.animate(
        [
          { transform: `${place} scale(0.7)`, clipPath: "inset(50% 50% 50% 50%)", opacity: 1, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
          { transform: `${drift} scale(1)`, clipPath: "inset(0% 0% 0% 0%)", opacity: 1, offset: 0.5, easing: "cubic-bezier(0.7, 0, 0.3, 1)" },
          { transform: `${drift} scale(0.92)`, clipPath: "inset(0% 0% 100% 0%)", opacity: 1 },
        ],
        { duration: 1700 }
      );
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = box.getBoundingClientRect();
      movedAt = performance.now();
      drop(e.clientX - rect.left, e.clientY - rect.top);
    };
    const idle = (now: number) => {
      if (now - movedAt > 2600) {
        const narrow = box.clientWidth < 861;
        const t = now / 1500;
        drop(
          box.clientWidth * (narrow ? 0.5 + Math.cos(t) * 0.26 : 0.72 + Math.cos(t) * 0.16),
          box.clientHeight * (narrow ? 0.68 + Math.sin(t * 2) * 0.1 : 0.5 + Math.sin(t * 2) * 0.2)
        );
      }
      frameId = requestAnimationFrame(idle);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId);
      if (entry.isIntersecting) frameId = requestAnimationFrame(idle);
    });
    watch.observe(area);
    area.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      watch.disconnect();
      area.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="trail" ref={ref} aria-hidden="true">
      {Array.from({ length: POOL }, (_, i) => (
        <img key={i} src={`/projects/${SHOTS[i % SHOTS.length]}.webp`} alt="" width={1280} height={800} />
      ))}
    </div>
  );
}
