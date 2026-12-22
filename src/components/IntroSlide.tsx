"use client";

import Image from "next/image";
import { useSlideStage } from "@/components/SlideShell";

const photos = [
  { src: "/fotos-helena/helena-hat-2-v2.png", alt: "Helena com chapéu 2", animation: "animate-photo-drop" },
  { src: "/fotos-helena/helena-3.webp", alt: "Helena 3", animation: "animate-photo-slide-left" },
  { src: "/fotos-helena/helena-hat-1-v2.png", alt: "Helena com chapéu 1", animation: "animate-photo-slide-right" },
  { src: "/fotos-helena/helena-9.webp", alt: "Helena 9", animation: "animate-photo-drop-twist" },
];

export function IntroSlide() {
  const stage = useSlideStage();

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 py-4">
      {stage >= 1 && (
        <p className="animate-fade-in-up text-center text-sm font-medium uppercase tracking-[0.25em] text-pink">
          Para a minha pessoa favorita
        </p>
      )}

      {stage >= 2 && (
        <div className="text-center">
          <h1 className="animate-fade-in-up font-sans text-4xl font-medium tracking-tight text-pink sm:text-6xl">
            Princesa Helena
          </h1>
          <p
            className="animate-fade-in-up mt-5 text-lg text-pink-soft sm:text-2xl"
            style={{ animationDelay: "180ms" }}
          >
            a mulher que me derrete o coração todos os dias
          </p>
        </div>
      )}

      {stage >= 3 && (
        <div className="grid w-full max-w-5xl grid-cols-4 gap-2 sm:gap-4">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`relative aspect-[3/4] max-h-[22vh] overflow-hidden rounded-xl sm:max-h-[42vh] sm:rounded-2xl ${photo.animation}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
                priority
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
