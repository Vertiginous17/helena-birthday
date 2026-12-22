"use client";

import { SlideContentLayout } from "@/components/SlideContentLayout";
import { useSlideStage } from "@/components/SlideShell";

export function Prenda4Slide() {
  const stage = useSlideStage();

  return (
    <SlideContentLayout photo={{ src: "/fotos-helena/helena-9.webp", alt: "Helena 9" }}>
      {stage >= 1 && (
        <p className="animate-fade-in-up text-xl leading-relaxed text-foreground/85 italic sm:text-2xl">
          Entre todas as palavras que já escrevi sobre ti, há sempre mais uma
          que gostava de te dizer.
        </p>
      )}
      {stage >= 2 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Mas eu tenho um problema nisso, e não sou muito bom escritor. Deste modo,
          deixo este dom da palavra para quem o tem, e aproveito para revelar aqui
          a penúltima prenda desta noite.
        </p>
      )}
      {stage >= 3 && (
        <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
          Como somos pobres, e queremos ter uma casa, decidi não fazer a compra do livro,
          e dou-te um dos primeiros que eu tive. Obviamente que é de dinossauros como tu adoras.
        </p>
      )}
      {stage >= 4 && (
        <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
          {stage >= 5 ? (
            <>
              <span className="word-erased">Livro</span>{" "}
              <span className="animate-word-pop font-medium text-foreground">Códice</span>
            </>
          ) : (
            <span className="animate-fade-in-up">Livro</span>
          )}
        </p>
      )}
    </SlideContentLayout>
  );
}
