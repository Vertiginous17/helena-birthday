export type Slide = {
  slug: string;
  title: string;
};

export const slides: Slide[] = [
  { slug: "introducao", title: "Introdução" },
  { slug: "estado-de-arte", title: "Estado de arte" },
  { slug: "a-letra-c", title: "A letra C" },
  { slug: "prenda-1", title: "Prenda 1" },
  { slug: "prenda-2", title: "Prenda 2" },
  { slug: "prenda-3", title: "Prenda 3" },
  { slug: "prenda-4", title: "Prenda 4" },
  { slug: "prenda-5", title: "Prenda 5" },
  { slug: "conclusao", title: "Conclusão" },
];

export function getSlideBySlug(slug: string) {
  return slides.find((slide) => slide.slug === slug);
}

export function getSlideIndex(slug: string) {
  return slides.findIndex((slide) => slide.slug === slug);
}
