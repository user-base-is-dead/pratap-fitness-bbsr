import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import p1 from "@/assets/gallery/p1.jpeg";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Years Training", value: 5 },
  { label: "Bench PR (kg)", value: 110 },
  { label: "Squat PR (kg)", value: 140 },
  { label: "Sessions / Week", value: 6 },
];

export function About() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".about-img", {
      scale: 1.2,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
    });

    gsap.from(".about-line", {
      yPercent: 100,
      stagger: 0.08,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".about-copy", start: "top 80%" },
    });

    root.current!.querySelectorAll<HTMLElement>(".stat-num").forEach((el) => {
      const target = Number(el.dataset.value);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
        onUpdate: () => { el.textContent = Math.round(obj.v).toString(); },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="about" className="relative bg-background py-24 md:py-40 px-6 md:px-12">
      <div className="grid md:grid-cols-12 gap-8 md:gap-16 max-w-[1600px] mx-auto">
        <div className="md:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm" data-cursor="hover">
            <img src={p1} alt="Athlete portrait" className="about-img absolute inset-0 w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 text-xs tracking-[0.3em] text-gold uppercase bg-noir/60 backdrop-blur px-3 py-1.5">EST. 2021</div>
          </div>
        </div>

        <div className="about-copy md:col-span-7 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold mb-6 overflow-hidden block"><span className="about-line inline-block">— About / 01</span></span>
          <h2 className="font-display text-4xl md:text-7xl leading-[0.95] mb-8">
            <span className="block overflow-hidden"><span className="about-line inline-block">A craft of</span></span>
            <span className="block overflow-hidden"><span className="about-line inline-block text-gold">iron, sweat</span></span>
            <span className="block overflow-hidden"><span className="about-line inline-block">& patience.</span></span>
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-xl leading-relaxed mb-12">
            The Fitness is the personal showcase of an aspiring aesthetic athlete training out of Mumbai.
            Years spent under the bar — chasing symmetry, conditioning, and a body built honestly.
            No shortcuts. Just reps, rest and ruthless consistency.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border pt-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl md:text-5xl text-gold">
                  <span className="stat-num" data-value={s.value}>0</span>
                  <span className="text-foreground/40">+</span>
                </div>
                <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground/50 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
