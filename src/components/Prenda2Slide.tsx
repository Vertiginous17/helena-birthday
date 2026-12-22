"use client";

import { SlideContentLayout } from "@/components/SlideContentLayout";
import { useSlideStage } from "@/components/SlideShell";

export function Prenda2Slide() {
  const stage = useSlideStage();

  return (
    <SlideContentLayout photo={{ src: "/fotos-helena/helena-6.webp", alt: "Helena 6" }}>
      {stage >= 1 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Começamos pela prenda mais simples, e em que a escolha foi apenas olhar,
          e perceber que era algo que encaixava na perfeição com esta princesa.
        </p>
      )}
      {stage >= 2 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          É algo que usas todos os dias, e que eu nossa casa vamos usar muitas
          vezes em conjunto.
        </p>
      )}
      {stage >= 3 && (
        <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
          {stage >= 4 ? (
            <>
              <span className="word-erased">Manta</span>{" "}
              <span className="animate-word-pop font-medium text-foreground">Cobertor</span>
            </>
          ) : (
            <span className="animate-fade-in-up">Manta</span>
          )}
        </p>
      )}
    </SlideContentLayout>
  );
}
