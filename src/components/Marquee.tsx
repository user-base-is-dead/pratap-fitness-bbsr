export function Marquee({ text, reverse = false }: { text: string; reverse?: boolean }) {
  return (
    <div className="overflow-hidden border-y border-border py-4 md:py-6 bg-background">
      <div className={`flex gap-12 whitespace-nowrap ${reverse ? "animate-[marquee-r_40s_linear_infinite]" : "animate-[marquee_40s_linear_infinite]"}`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="font-display text-4xl md:text-7xl text-gold/90 tracking-tight">
            {text} <span className="text-foreground/30">✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes marquee-r { from { transform: translateX(-50%) } to { transform: translateX(0) } }
      `}</style>
    </div>
  );
}
