import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { GalleryHorizontal } from "@/components/GalleryHorizontal";
import { PosesList } from "@/components/PosesList";
import { Contact } from "@/components/Contact";
import { Grain } from "@/components/Grain";
import { CustomCursor } from "@/components/CustomCursor";
import { useLenis } from "@/hooks/useLenis";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Fitness — Built Not Born" },
      { name: "description", content: "A cinematic portfolio of strength, discipline and aesthetic craft. Personal training showcase from Mumbai." },
      { property: "og:title", content: "The Fitness — Built Not Born" },
      { property: "og:description", content: "Strength · Discipline · Aesthetics. A personal fitness portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  useLenis();

  return (
    <main className="bg-background text-foreground">
      <Preloader onDone={() => setReady(true)} />
      <Grain />
      <CustomCursor />
      <Hero />
      <Marquee text="STRENGTH · DISCIPLINE · AESTHETICS" />
      <About />
      <GalleryHorizontal />
      <Marquee text="BUILT NOT BORN" reverse />
      <PosesList />
      <Contact />
      {/* keep ready var referenced */}
      <span className="hidden">{ready ? "y" : "n"}</span>
    </main>
  );
}
