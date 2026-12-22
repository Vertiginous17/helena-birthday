"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { slides } from "@/lib/slides";
import { MusicPlayer } from "@/components/MusicPlayer";

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);

  return (
    <aside
      className={[
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-border bg-surface/70 transition-[width] duration-200 ease-out",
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
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="Passos da apresentação">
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
                  {expanded && <span className="truncate">{slide.title}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-3">
        <p className="truncate text-[11px] text-muted">
          {expanded ? `${slides.length} passos` : `${slides.length}`}
        </p>
        <MusicPlayer expanded={expanded} />
      </div>
    </aside>
  );
}
