import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import p2 from "@/assets/gallery/p2.jpeg";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const split = (el: HTMLElement) => {
      const text = el.textContent || "";
      el.innerHTML = text
        .split("")
        .map((c) => `<span class="inline-block">${c === " " ? "&nbsp;" : c}</span>`)
        .join("");
      return el.querySelectorAll("span");
    };

    const lines = root.current!.querySelectorAll<HTMLElement>(".hero-line");
    lines.forEach((l, i) => {
      const chars = split(l);
      gsap.from(chars, {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.03,
        delay: 2.6 + i * 0.15,
      });
    });

    gsap.from(".hero-meta", { y: 30, opacity: 0, duration: 1, delay: 3.4, stagger: 0.1, ease: "power3.out" });

    gsap.to(".hero-img", {
      yPercent: 25,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".hero-headline", {
      yPercent: -40,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative h-[100svh] w-full overflow-hidden bg-noir vignette">
      <img src={p2} alt="The Fitness hero" className="hero-img absolute inset-0 w-full h-[120%] object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-noir/20 to-noir" />

      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
        <span className="font-display text-gold text-sm tracking-widest">TF / 2026</span>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] text-foreground/70">
          <a href="#about" data-cursor="hover">About</a>
          <a href="#gallery" data-cursor="hover">Showcase</a>
          <a href="#contact" data-cursor="hover">Contact</a>
        </div>
        <span className="text-xs uppercase tracking-[0.2em] text-foreground/70">Mumbai · IN</span>
      </nav>

      <div className="hero-headline absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 md:px-12 z-10">
        <div className="overflow-hidden"><h1 className="hero-line font-display text-[18vw] md:text-[14vw] leading-[0.85] text-foreground">BUILT</h1></div>
        <div className="overflow-hidden"><h1 className="hero-line font-display text-[18vw] md:text-[14vw] leading-[0.85] text-gold pl-[10vw]">NOT</h1></div>
        <div className="overflow-hidden"><h1 className="hero-line font-display text-[18vw] md:text-[14vw] leading-[0.85] text-foreground">BORN.</h1></div>
      </div>

      <div className="absolute bottom-8 inset-x-0 flex justify-between px-6 md:px-12 z-10">
        <div className="hero-meta max-w-xs text-xs uppercase tracking-[0.2em] text-foreground/60">
          A portfolio of strength, discipline & aesthetic craft.
        </div>
        <div className="hero-meta text-xs uppercase tracking-[0.2em] text-foreground/60 flex items-center gap-3">
          <span className="w-8 h-px bg-gold" />Scroll
        </div>
      </div>
    </section>
  );
}
