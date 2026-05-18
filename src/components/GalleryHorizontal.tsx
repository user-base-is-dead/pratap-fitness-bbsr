import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import p1 from "@/assets/gallery/p1.jpeg";
import p2 from "@/assets/gallery/p2.jpeg";
import p3 from "@/assets/gallery/p3.jpeg";
import p4 from "@/assets/gallery/p4.jpeg";
import p5 from "@/assets/gallery/p5.jpeg";
import p6 from "@/assets/gallery/p6.jpeg";
import p7 from "@/assets/gallery/p7.jpeg";
import p8 from "@/assets/gallery/p8.jpeg";
import p9 from "@/assets/gallery/p9.jpeg";
import p10 from "@/assets/gallery/p10.jpeg";

gsap.registerPlugin(ScrollTrigger);

export const photos = [
  { src: p1, label: "Side Profile", num: "01" },
  { src: p9, label: "Full Stance", num: "02" },
  { src: p2, label: "Chest & Arms", num: "03" },
  { src: p7, label: "Pose Study", num: "04" },
  { src: p4, label: "Cable Day", num: "05" },
  { src: p5, label: "Back Detail", num: "06" },
  { src: p3, label: "Double Bicep", num: "07" },
  { src: p6, label: "Mirror Work", num: "08" },
  { src: p10, label: "Late Night", num: "09" },
  { src: p8, label: "Avi's Fitness", num: "10" },
];

export function GalleryHorizontal() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="gallery" className="relative bg-noir overflow-hidden">
      <div className="md:h-screen flex items-center">
        <div ref={track} className="flex gap-6 md:gap-10 px-6 md:px-12 py-16 md:py-0 flex-col md:flex-row">
          <div className="md:w-[40vw] shrink-0 flex flex-col justify-center md:pr-10">
            <span className="text-xs uppercase tracking-[0.3em] text-gold mb-6">— Showcase / 02</span>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              The <span className="text-gold">visual</span><br />archive.
            </h2>
            <p className="mt-6 text-foreground/60 max-w-sm">Ten frames from the floor. Drag, scroll, breathe.</p>
            <div className="hidden md:flex items-center gap-3 mt-10 text-xs uppercase tracking-[0.3em] text-foreground/50">
              <span className="w-12 h-px bg-gold" /> Scroll →
            </div>
          </div>

          {photos.map((p) => (
            <figure key={p.num} data-cursor="hover" className="relative shrink-0 w-[80vw] md:w-[36vw] aspect-[3/4] overflow-hidden rounded-sm group">
              <img src={p.src} alt={p.label} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/80 to-transparent" />
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <span className="font-display text-2xl md:text-3xl">{p.label}</span>
                <span className="font-display text-gold text-sm">/{p.num}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
