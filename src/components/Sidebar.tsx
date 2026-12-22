"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { slides } from "@/lib/slides";
import { MusicPlayer } from "@/components/MusicPlayer";

function ToggleIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={[
        "h-5 w-5 transition-transform duration-200",
        expanded ? "" : "rotate-180",
      ].join(" ")}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="9" y1="4" x2="9" y2="20" />
      <polyline points="15 10 13 12 15 14" />
    </svg>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  // Close the mobile step drawer after choosing a slide.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const stepList = (onSelect?: () => void) => (
    <ul className="flex flex-col gap-1">
      {slides.map((slide, index) => {
        const href = `/${slide.slug}`;
        const active = pathname === href;
        const stepNumber = index + 1;

        return (
          <li key={slide.slug}>
            <Link
              href={href}
              title={slide.title}
              onClick={onSelect}
              className={[
                "group flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors",
                active
                  ? "bg-accent/60 text-foreground"
                  : "text-foreground/80 hover:bg-surface-hover hover:text-foreground",
              ].join(" ")}
            >
              <span
                className={[
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                  active
                    ? "bg-[#e6cbc3] text-foreground"
                    : "bg-[#f3e8e3] text-foreground/70 group-hover:bg-[#ecdeda]",
                ].join(" ")}
              >
                {stepNumber}
              </span>
              <span className="truncate">{slide.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Mobile: compact top bar with music + step drawer */}
      <div className="sm:hidden">
        <div className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between gap-2 border-b border-border bg-surface/95 px-3 backdrop-blur-sm">
          <span className="truncate text-sm font-medium tracking-wide text-foreground">
            Apresentação
          </span>
          <div className="flex shrink-0 items-center gap-2">
            {isMobile && <MusicPlayer expanded={false} />}
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-label={mobileOpen ? "Fechar passos" : "Abrir passos"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-md text-muted hover:bg-surface-hover hover:text-foreground"
            >
              <ToggleIcon expanded={!mobileOpen} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <button
            type="button"
            aria-label="Fechar passos"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-foreground/15"
          />
        )}

        <aside
          aria-label="Passos da apresentação"
          className={[
            "fixed inset-x-0 top-14 z-50 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-border bg-surface/95 px-2 py-3 shadow-lg backdrop-blur-sm transition-all duration-200 ease-out",
            mobileOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0",
          ].join(" ")}
        >
          <nav aria-label="Passos da apresentação">{stepList(() => setMobileOpen(false))}</nav>
          <p className="px-3 py-3 text-[11px] text-muted">
            {slides.length} passos · toca no ecrã para avançar
          </p>
        </aside>
      </div>

      {/* Desktop: retractable sidebar */}
      <aside
        className={[
          "hidden shrink-0 flex-col border-r border-border bg-surface/70 transition-[width] duration-200 ease-out sm:flex",
          expanded ? "w-72" : "w-16",
        ].join(" ")}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {expanded && (
            <span className="truncate text-sm font-medium tracking-wide text-foreground">
              Apresentação
            </span>
          )}
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-label={expanded ? "Recolher barra lateral" : "Expandir barra lateral"}
            aria-expanded={expanded}
            className="ml-auto flex h-9 w-9 items-center justify-center rounded-md text-muted hover:bg-surface-hover hover:text-foreground"
          >
            <ToggleIcon expanded={expanded} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="Passos da apresentação">
          {stepList()}
        </nav>

        <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-3">
          <p className="truncate text-[11px] text-muted">
            {expanded ? `${slides.length} passos` : `${slides.length}`}
          </p>
          {!isMobile && <MusicPlayer expanded={expanded} />}
        </div>
      </aside>
    </>
  );
}
