export type Track = {
  src: string;
  label: string;
};

// Add more songs to public/music/ and register them here.
export const tracks: Record<string, Track> = {
  sprinter: { src: "/music/Sprinter.mp3", label: "Sprinter" },
  calipo: { src: "/music/CalipoDeCerveja.mp3", label: "Calipo de Cerveja" },
  lastChristmas: { src: "/music/LastChristmas.mp3", label: "Last Christmas" },
  papaia: { src: "/music/Papaia.mp3", label: "Papaia" },
  plutonioCR7: { src: "/music/PlutonioCR7.mp3", label: "Plutonio CR7" },
};

// Assign a track to each slide slug. Slides using the same track keep playing smoothly.
export const slideMusic: Record<string, Track> = {
  introducao: tracks.sprinter,
  "estado-de-arte": tracks.sprinter,
  "a-letra-c": tracks.calipo,
  "prenda-1": tracks.calipo,
  "prenda-2": tracks.calipo,
  "prenda-3": tracks.lastChristmas,
  "prenda-4": tracks.papaia,
  "prenda-5": tracks.papaia, // switches to PlutonioCR7 only when the final content is revealed
  conclusao: tracks.plutonioCR7,
};

export function getTrackForSlide(slug: string): Track {
  return slideMusic[slug] ?? tracks.sprinter;
}
