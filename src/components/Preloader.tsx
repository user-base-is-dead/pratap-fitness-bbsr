import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onDone();
      },
    });
    const counter = { v: 0 };
    tl.to(counter, {
      v: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => {
        if (numRef.current) numRef.current.textContent = Math.round(counter.v).toString().padStart(3, "0");
      },
    })
      .to(titleRef.current, { y: "-100%", duration: 0.9, ease: "expo.inOut" }, "+=0.2")
      .to(numRef.current, { y: "100%", duration: 0.9, ease: "expo.inOut" }, "<")
      .to(ref.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.3");
  }, [onDone]);

  if (hidden) return null;

  return (
    <div ref={ref} className="fixed inset-0 z-[300] bg-noir flex flex-col items-center justify-center overflow-hidden">
      <div className="overflow-hidden">
        <h1 ref={titleRef} className="font-display text-gold text-5xl md:text-8xl tracking-tighter">THE FITNESS</h1>
      </div>
      <div className="overflow-hidden mt-6">
        <span ref={numRef} className="font-display text-foreground/60 text-2xl md:text-4xl block">000</span>
      </div>
    </div>
  );
}
