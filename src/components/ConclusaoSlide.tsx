"use client";

import { SlideContentLayout } from "@/components/SlideContentLayout";
import { useSlideStage } from "@/components/SlideShell";

function AnatomicalHeart() {
  return (
    <img
      src="/anatomical-heart.svg"
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      className="ml-2 inline-block align-middle"
    />
  );
}


export function ConclusaoSlide() {
  const stage = useSlideStage();

  return (
    <SlideContentLayout
      photos={[
        { src: "/fotos-helena/helena-10.webp", alt: "Helena 10" },
        { src: "/fotos-helena/helena-12.webp", alt: "Helena 12" },
      ]}
    >
      {stage >= 1 && (
        <>
          <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg">
            Mais um ano ao teu lado, meu amor. Tenho a dizer que sou eu que estou de parabéns,
            por conseguir segurar-te por mais um ano, e com a esperança de conseguir
            fazê-lo durante uma vida inteira.
          </p>
          <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg" style={{ animationDelay: "120ms" }}>
            Só tenho boas coisas a dizer sobre ti e sobre o que me fazes e trazes. Espero
            que esta prenda seja pouco espectável, que fiques surpreendida e que venhas
            ver este site mais vezes. E espero ter coragem de fazer uma nova versão para o ano que vem.
          </p>
          <p className="animate-fade-in-up text-base leading-relaxed text-foreground/80 sm:text-lg" style={{ animationDelay: "240ms" }}>
            Como tu acabas sempre com frases lindas, vou fazê-lo também: és pessoa mais boa
            que a minha vida tem. És a minha melhor amiga, a minha crush, o meu ídolo de cientista
            e a minha soulmate, numa só pessoa. És vida, Helena Cruz, para ti e para os outros
            em teu redor.
          </p>
        </>
      )}

      {stage >= 2 && (
        <p className="animate-fade-in-up pt-2 font-sans text-xl italic tracking-wide text-foreground/85 sm:text-2xl">
          Para sempre, o teu Jojó.
          <AnatomicalHeart />
        </p>
      )}
    </SlideContentLayout>
  );
}
