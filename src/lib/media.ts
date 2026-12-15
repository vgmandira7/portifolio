/** Descobre que tipo de vídeo é a partir do link que você colocou em projects.ts */
export type ResolvedVideo =
  | { kind: "file"; src: string }
  | { kind: "youtube"; src: string; id: string }
  | { kind: "embed"; src: string };

export function resolveVideo(src: string): ResolvedVideo {
  const youtube = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (youtube) return { kind: "youtube", src, id: youtube[1] };
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(src)) return { kind: "file", src };
  return { kind: "embed", src };
}
