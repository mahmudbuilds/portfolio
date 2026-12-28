import { useEffect, useRef, type PointerEvent } from "react";

interface PrintProps {
  src: string;
  alt?: string;
}

/**
 * A screenshot printed in the page's two inks. Pointing at it brings in the real
 * colours from that spot. Touch screens get them once the picture is in view.
 */
export function Print({ src, alt }: PrintProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const watch = new IntersectionObserver(
      ([entry]) => ref.current?.toggleAttribute("data-colour", entry.isIntersecting),
      { rootMargin: "-30% 0px" }
    );
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);

  const aim = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  return (
    <div className="print" ref={ref} onPointerEnter={aim} onPointerLeave={aim}>
      <div className="inks">
        <img src={src} alt={alt} width={1280} height={800} loading="lazy" />
      </div>
      <img className="colour" src={src} alt="" width={1280} height={800} loading="lazy" />
    </div>
  );
}
