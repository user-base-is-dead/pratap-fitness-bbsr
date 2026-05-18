import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const xTo = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3" });
    const dxTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const dyTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });

    const move = (e: MouseEvent) => {
      xTo(e.clientX); yTo(e.clientY);
      dxTo(e.clientX); dyTo(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-cursor='hover']")) {
        gsap.to(ring, { scale: 2.4, borderColor: "var(--gold)", duration: 0.3 });
      } else {
        gsap.to(ring, { scale: 1, borderColor: "var(--gold)", duration: 0.3 });
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-gold pointer-events-none z-[200] mix-blend-difference" />
      <div ref={dotRef} className="custom-cursor fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-gold pointer-events-none z-[200]" />
    </>
  );
}
