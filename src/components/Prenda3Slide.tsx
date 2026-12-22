import { SlideContentLayout } from "@/components/SlideContentLayout";

export function Prenda3Slide() {
  return (
    <SlideContentLayout photo={{ src: "/fotos-helena/helena-11.jpg", alt: "Helena 11" }}>
      <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
        Aqui fazemos uma pausa. Já cheira a Natal!
      </p>
      <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
        Tantas prendas, vamos lá ter calma
      </p>
      <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
        Esta fica para o Natal. Retira esta prenda e coloca no teu pinheirinho lindo.
      </p>
    </SlideContentLayout>
  );
}
