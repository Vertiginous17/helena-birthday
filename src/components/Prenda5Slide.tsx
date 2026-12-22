"use client";

import { useEffect } from "react";
import { SlideContentLayout } from "@/components/SlideContentLayout";
import { useSlideStage } from "@/components/SlideShell";
import { tracks } from "@/lib/music";

const FINAL_STAGE = 4;

export function Prenda5Slide() {
  const stage = useSlideStage();

  useEffect(() => {
    const detail = stage >= FINAL_STAGE ? tracks.plutonioCR7 : null;
    window.dispatchEvent(new CustomEvent("presentation-music-override", { detail }));
    return () => {
      window.dispatchEvent(new CustomEvent("presentation-music-override", { detail: null }));
    };
  }, [stage]);

  return (
    <SlideContentLayout photo={{ src: "/fotos-helena/helena-13.webp", alt: "Helena 13" }}>
      {stage >= 1 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Por fim, vamos à prenda mais didática e fora da caixa.
        </p>
      )}
      {stage >= 2 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Como a vida é feita de aventuras e experiências, sugiro viver mais uma contigo.
        </p>
      )}
      {stage >= 3 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Espero que não tenhas dores na garganta para conseguires cantar nesse dia. Abre o livro!
        </p>
      )}
      {stage >= 4 && (
        <p className="text-base leading-relaxed text-foreground sm:text-2xl">
          <span className="animate-word-pop font-semibold tracking-wide text-foreground">
            CONCERTO
          </span>
        </p>
      )}
    </SlideContentLayout>
  );
}
