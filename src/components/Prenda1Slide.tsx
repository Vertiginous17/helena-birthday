"use client";

import { SlideContentLayout } from "@/components/SlideContentLayout";
import { useSlideStage } from "@/components/SlideShell";

export function Prenda1Slide() {
  const stage = useSlideStage();

  return (
    <SlideContentLayout photo={{ src: "/fotos-helena/helena-7.webp", alt: "Helena 7" }}>
      {stage >= 1 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Começamos pela prenda mais simples, e em que o processo foi apenas ir
          à feira e comprar a prenda.
        </p>
      )}
      {stage >= 2 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          É algo que vais usar muitas vezes comigo, que me vai fazer parecer
          ridículo, mas ao mesmo tempo super feliz (e hopefully de barriga cheia).
        </p>
      )}
      {stage >= 3 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          É também o único em que a letra é, realmente, um C.
        </p>
      )}
      {stage >= 4 && (
        <p className="text-base leading-relaxed text-foreground sm:text-lg">
          <span className="animate-fade-in-up font-medium">CESTA</span>
        </p>
      )}
    </SlideContentLayout>
  );
}
