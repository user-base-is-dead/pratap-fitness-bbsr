import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import p8 from "@/assets/gallery/p8.jpeg";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".cta-line", {
      yPercent: 110,
      stagger: 0.1,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: root.current, start: "top 70%" },
    });
    gsap.to(".cta-bg", {
      yPercent: -15,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: root });

  return (
    <section ref={root} id="contact" className="relative bg-noir overflow-hidden min-h-screen flex flex-col">
      <img src={p8} alt="" className="cta-bg absolute inset-0 w-full h-[120%] object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/80 to-noir/40" />

      <div className="relative flex-1 flex flex-col justify-center px-6 md:px-12 py-24">
        <span className="text-xs uppercase tracking-[0.3em] text-gold mb-6">— Connect / 04</span>
        <div className="overflow-hidden"><h2 className="cta-line font-display text-[16vw] md:text-[12vw] leading-[0.85]">TRAIN</h2></div>
        <div className="overflow-hidden"><h2 className="cta-line font-display text-[16vw] md:text-[12vw] leading-[0.85] text-gold pl-[8vw]">WITH</h2></div>
        <div className="overflow-hidden"><h2 className="cta-line font-display text-[16vw] md:text-[12vw] leading-[0.85]">ME.</h2></div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl">
          <a href="mailto:hello@thefitness.in" data-cursor="hover" className="group block border-t border-gold/40 pt-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">Email</div>
            <div className="font-display text-xl group-hover:text-gold transition-colors">hello@thefitness.in</div>
          </a>
          <a href="https://instagram.com" data-cursor="hover" className="group block border-t border-gold/40 pt-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">Instagram</div>
            <div className="font-display text-xl group-hover:text-gold transition-colors">@the.fitness</div>
          </a>
          <a href="https://wa.me/" data-cursor="hover" className="group block border-t border-gold/40 pt-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-2">WhatsApp</div>
            <div className="font-display text-xl group-hover:text-gold transition-colors">+91 · DM only</div>
          </a>
        </div>
      </div>

      <footer className="relative border-t border-border px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between gap-2 text-xs uppercase tracking-[0.3em] text-foreground/50">
        <span>© 2026 The Fitness</span>
        <span className="text-gold">Avi's Fitness · Mumbai</span>
        <span>Built with iron & GSAP</span>
      </footer>
    </section>
  );
}
