"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type NavItem = {
  slug: string;
  title: string;
};

type Props = {
  title: string;
  index: number;
  total: number;
  previous?: NavItem;
  next?: NavItem;
  revealStages?: number;
  showHeader?: boolean;
  backgroundSrc?: string;
  children: React.ReactNode;
};

const SlideStageContext = createContext(0);

export function useSlideStage() {
  return useContext(SlideStageContext);
}

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest("a, button, input, textarea, select, [role='button']") ||
      target.isContentEditable
  );
}

export function SlideShell({
  title,
  index,
  total,
  previous,
  next,
  revealStages = 0,
  showHeader = true,
  backgroundSrc,
  children,
}: Props) {
  const router = useRouter();
  const [stage, setStage] = useState(0);

  const previousHref = previous ? `/${previous.slug}` : undefined;
  const nextHref = next ? `/${next.slug}` : undefined;

  const advance = useCallback(() => {
    if (stage < revealStages) {
      setStage(stage + 1);
    } else if (nextHref) {
      router.push(nextHref);
    }
  }, [nextHref, revealStages, router, stage]);

  const goBack = useCallback(() => {
    if (previousHref) {
      router.push(previousHref);
    }
  }, [previousHref, router]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isInteractiveTarget(event.target)) return;

      if (event.key === "ArrowRight" || event.key === " " || event.key === "Enter") {
        event.preventDefault();
        advance();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goBack();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [advance, goBack]);

  return (
    <SlideStageContext.Provider value={stage}>
      <div className="relative flex h-full flex-col overflow-hidden px-8 py-10 sm:px-12 lg:px-16">
        {backgroundSrc && (
          <>
            <Image
              src={backgroundSrc}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-background/25" />
          </>
        )}

        {showHeader && (
          <header className="relative z-10 mb-10 shrink-0">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted">
              Passo {index + 1} de {total}
            </p>
            <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
          </header>
        )}

        <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>

        <footer className="relative z-10 mt-10 flex shrink-0 items-center justify-between border-t border-border pt-6">
          {previous ? (
            <Link
              href={`/${previous.slug}`}
              className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5">
                ←
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-muted/80">
                  Anterior
                </span>
                {previous.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            revealStages > 0 ? (
              <button
                type="button"
                onClick={advance}
                className="group inline-flex items-center gap-2 text-right text-sm text-muted transition-colors hover:text-foreground"
              >
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted/80">
                    {stage < revealStages ? "Revelar" : "Seguinte"}
                  </span>
                  {next.title}
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            ) : (
              <Link
                href={`/${next.slug}`}
                className="group inline-flex items-center gap-2 text-right text-sm text-muted transition-colors hover:text-foreground"
              >
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted/80">
                    Seguinte
                  </span>
                  {next.title}
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            )
          ) : (
            <div />
          )}
        </footer>
      </div>
    </SlideStageContext.Provider>
  );
}
