import { notFound } from "next/navigation";
import { getSlideBySlug, getSlideIndex, slides } from "@/lib/slides";
import { SlideShell } from "@/components/SlideShell";
import { IntroSlide } from "@/components/IntroSlide";
import { EstadoDeArteSlide } from "@/components/EstadoDeArteSlide";
import { ALetraCSlide } from "@/components/ALetraCSlide";
import { Prenda1Slide } from "@/components/Prenda1Slide";
import { Prenda2Slide } from "@/components/Prenda2Slide";
import { Prenda3Slide } from "@/components/Prenda3Slide";
import { Prenda4Slide } from "@/components/Prenda4Slide";
import { Prenda5Slide } from "@/components/Prenda5Slide";
import { ConclusaoSlide } from "@/components/ConclusaoSlide";

const slideComponents: Record<string, () => React.JSX.Element> = {
  introducao: IntroSlide,
  "estado-de-arte": EstadoDeArteSlide,
  "a-letra-c": ALetraCSlide,
  "prenda-1": Prenda1Slide,
  "prenda-2": Prenda2Slide,
  "prenda-3": Prenda3Slide,
  "prenda-4": Prenda4Slide,
  "prenda-5": Prenda5Slide,
  conclusao: ConclusaoSlide,
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return slides.map((slide) => ({ slug: slide.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const slide = getSlideBySlug(slug);

  if (!slide) {
    return { title: "Página não encontrada" };
  }

  return {
    title: `${slide.title} | Apresentação`,
  };
}

export default async function SlidePage({ params }: Props) {
  const { slug } = await params;
  const slide = getSlideBySlug(slug);

  if (!slide) {
    notFound();
  }

  const index = getSlideIndex(slug);
  const previous = index > 0 ? slides[index - 1] : undefined;
  const next = index < slides.length - 1 ? slides[index + 1] : undefined;
  const Content = slideComponents[slug];

  return (
    <SlideShell
      key={slug}
      title={slide.title}
      index={index}
      total={slides.length}
      previous={previous}
      next={next}
      revealStages={
        slug === "introducao"
          ? 3
          : slug === "prenda-1"
            ? 4
            : slug === "prenda-2"
              ? 4
              : slug === "prenda-4"
                ? 5
                : slug === "prenda-5"
                  ? 4
                  : slug === "conclusao"
                    ? 2
                    : 0
      }
      showHeader={slug !== "introducao"}
      backgroundSrc={slug === "introducao" ? "/background/baloon.jpg" : undefined}
    >
      <Content />
    </SlideShell>
  );
}
