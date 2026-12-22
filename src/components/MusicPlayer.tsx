"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getTrackForSlide, type Track } from "@/lib/music";

type Props = {
  expanded: boolean;
};

export function MusicPlayer({ expanded }: Props) {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSrcRef = useRef<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [override, setOverride] = useState<Track | null>(null);

  const slug = pathname.split("/").filter(Boolean)[0] || "introducao";
  const baseTrack = getTrackForSlide(slug);
  const track = override ?? baseTrack;

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setPlaying(true);
      setBlocked(false);
    } catch {
      setPlaying(false);
      setBlocked(true);
    }
  }, []);

  // Clear per-slide overrides when navigating to a different slide.
  useEffect(() => {
    setOverride(null);
  }, [slug]);

  // Allow a slide to temporarily override its music (e.g. reveal-triggered).
  useEffect(() => {
    function onOverride(event: Event) {
      const detail = (event as CustomEvent<Track | null>).detail;
      setOverride(detail ?? null);
    }
    window.addEventListener("presentation-music-override", onOverride);
    return () => window.removeEventListener("presentation-music-override", onOverride);
  }, []);

  // Browsers block autoplay with sound until the first user interaction.
  useEffect(() => {
    if (!blocked) return;
    const unlock = () => {
      void tryPlay();
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [blocked, tryPlay]);

  // Only change the audio source when the song is different,
  // so slides sharing a song keep playing without restarting.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || currentSrcRef.current === track.src) return;
    currentSrcRef.current = track.src;
    audio.src = track.src;
    audio.load();
    if (!userPaused) void tryPlay();
  }, [track.src, tryPlay, userPaused]);

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setUserPaused(false);
      void tryPlay();
    } else {
      audio.pause();
      setUserPaused(true);
      setPlaying(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? "Pausar música" : "Tocar música"}
        title={playing ? "Pausar música" : "Tocar música"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
      >
        {playing ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
      </button>
      {expanded && (
        <span className="truncate text-[11px] text-muted">
          {playing ? track.label : "Música pausada"}
        </span>
      )}
    </div>
  );
}
