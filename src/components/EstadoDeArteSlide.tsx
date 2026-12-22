import Image from "next/image";

const keywords = [
  "Leninha",
  "Aniversário",
  "27",
  "C",
  "PowerPoint",
  "És boa que fode",
];

export function EstadoDeArteSlide() {
  return (
    <section className="relative min-h-0 flex-1">
      <div className="flex h-full flex-col justify-center gap-6 sm:max-w-[60%] sm:pr-8">
        <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
          Fizemos uma análise da literatura em vigor, e verificamos uma
          indisponibilidade de informação muito grande. Deste modo, decidimos
          proceder com a apresentação em formato digital.
        </p>
        <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
          Concluímos, assim, que os restantes namorados do mundo não costumam
          fazer apresentações bonitas para as suas namorada (ou não as partilham
          online)
        </p>

        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Palavras-chave
          </p>
          <ul className="flex flex-wrap gap-2">
            {keywords.map((keyword) => (
              <li
                key={keyword}
                className="rounded-full border border-border bg-surface/70 px-3 py-1 text-sm text-foreground/80"
              >
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative ml-auto mt-8 aspect-square w-[min(40vh,340px)] overflow-hidden rounded-2xl sm:absolute sm:bottom-0 sm:right-0 sm:mt-0">
        <Image
          src="/fotos-helena/helena-8.webp"
          alt="Helena 8"
          fill
          sizes="(max-width: 640px) 40vh, 340px"
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}
