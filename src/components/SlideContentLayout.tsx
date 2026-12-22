import Image from "next/image";

export type Photo = {
  src: string;
  alt: string;
};

type Props = {
  photo?: Photo;
  photos?: Photo[];
  children: React.ReactNode;
};

export function SlideContentLayout({ photo, photos, children }: Props) {
  const photoList = photos ?? (photo ? [photo] : []);
  const hasPhotos = photoList.length > 0;

  return (
    <section className="relative min-h-0 flex-1">
      <div
        className={[
          "flex h-full flex-col justify-center gap-4 sm:gap-6",
          hasPhotos ? "sm:max-w-[60%] sm:pr-8" : "max-w-3xl",
        ].join(" ")}
      >
        {children}
      </div>

      {photoList.length === 1 && (
        <div className="relative ml-auto mt-5 aspect-square w-[min(28vh,240px)] overflow-hidden rounded-2xl sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[min(40vh,340px)]">
          <Image
            src={photoList[0].src}
            alt={photoList[0].alt}
            fill
            sizes="(max-width: 640px) 40vh, 340px"
            className="object-cover"
            priority
          />
        </div>
      )}

      {photoList.length > 1 && (
        <div className="relative ml-auto mt-5 grid w-full max-w-[min(30vh,260px)] grid-cols-2 gap-2 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:max-w-[min(44vh,380px)] sm:gap-3">
          {photoList.map((item) => (
            <div
              key={item.src}
              className="relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 22vh, 190px"
                className="object-cover"
                priority
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
