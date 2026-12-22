import { SlideContentLayout } from "@/components/SlideContentLayout";

export function ALetraCSlide() {
  return (
    <SlideContentLayout photo={{ src: "/fotos-helena/helena-2.webp", alt: "Helena 2" }}>
      <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
        A letra C é muito bonita. É o início do teu nome menos desejado, mas muito
        adorado por mim, e o início dos nossos apelidos (e futuramente da Carlota).
      </p>
      <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
        E, com já percebeste, o mundo vem da nossa interpretação dele. Se virmos tudo
        como um C, tudo é um C!
      </p>
      <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
        Desta forma, e como as prendas são todas físicas, aproveito os próximos slides
        para apresentação do meu raciocínio com esta letra.
      </p>
    </SlideContentLayout>
  );
}
