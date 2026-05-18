import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { photos } from "./GalleryHorizontal";

const poses = [
  { name: "Front Double Biceps", img: photos[6].src },
  { name: "Side Chest", img: photos[0].src },
  { name: "Back Double Biceps", img: photos[6].src },
  { name: "Lat Spread", img: photos[4].src },
  { name: "Most Muscular", img: photos[2].src },
  { name: "Vacuum Pose", img: photos[7].src },
];

export function PosesList() {
  const root = useRef<HTMLDivElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const move = (e: MouseEvent) => {
      gsap.to(imgWrap.current, { x: e.clientX, y: e.clientY, duration: 0.6, ease: "power3" });
    };
    const node = root.current!;
    node.addEventListener("mousemove", move);
    return () => node.removeEventListener("mousemove", move);
  }, { scope: root });

  return (
    <section ref={root} className="relative bg-background py-24 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-gold">— Poses / 03</span>
        <h2 className="font-display text-5xl md:text-8xl leading-[0.95] mt-4 mb-16">
          The <span className="text-gold italic">discipline</span><br /> of stillness.
        </h2>

        <ul className="border-t border-border">
          {poses.map((p, i) => (
            <li
              key={p.name}
              data-cursor="hover"
              onMouseEnter={() => {
                setActive(i);
                gsap.to(imgWrap.current, { opacity: 1, scale: 1, duration: 0.4 });
              }}
              onMouseLeave={() => gsap.to(imgWrap.current, { opacity: 0, scale: 0.9, duration: 0.4 })}
              className="group flex items-center justify-between py-6 md:py-8 border-b border-border cursor-none transition-colors hover:bg-card/50 px-2"
            >
              <span className="font-display text-3xl md:text-6xl transition-transform duration-500 group-hover:translate-x-4 group-hover:text-gold">
                {p.name}
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/40">
                0{i + 1} / 0{poses.length}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div
        ref={imgWrap}
        className="hidden md:block fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[360px] pointer-events-none z-50 opacity-0 scale-90"
      >
        <img src={poses[active].img} alt="" className="w-full h-full object-cover rounded-sm shadow-2xl" />
      </div>
    </section>
  );
}
