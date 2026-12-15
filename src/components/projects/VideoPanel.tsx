import { useState } from "react";
import { Play, Video as VideoIcon } from "lucide-react";
import type { Project } from "@/data/projects";
import { resolveVideo } from "@/lib/media";
import { cn } from "@/lib/cn";
import { EmptySlot } from "@/components/projects/EmptySlot";

/** Aba "Vídeo": arquivo .mp4, YouTube ou embed. YouTube/embeds só carregam após o clique. */
export function VideoPanel({ project }: { project: Project }) {
  const videos = project.videos ?? [];
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);

  if (videos.length === 0) {
    return (
      <EmptySlot
        icon={VideoIcon}
        title="Vídeo em breve"
        text="Uma apresentação rápida mostrando o projeto funcionando vai aparecer aqui."
      />
    );
  }

  const video = videos[index];
  const resolved = resolveVideo(video.src);
  const vertical = video.vertical === true;

  const select = (i: number) => {
    setIndex(i);
    setStarted(false);
  };

  const frame = cn(
    "relative mx-auto border-3 border-ink bg-neo-black",
    vertical ? "aspect-[9/16] h-[min(68vh,620px)]" : "aspect-video w-full max-w-[860px]",
  );

  let player;
  if (resolved.kind === "file") {
    player = (
      <video
        key={resolved.src}
        className="h-full w-full object-contain"
        src={resolved.src}
        poster={video.poster}
        controls
        playsInline
        preload="metadata"
      >
        Seu navegador não consegue reproduzir este vídeo.
      </video>
    );
  } else if (started) {
    const src =
      resolved.kind === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${resolved.id}?autoplay=1&rel=0`
        : resolved.src;
    player = (
      <iframe
        title={video.title}
        src={src}
        className="h-full w-full"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  } else {
    const poster = video.poster ?? (resolved.kind === "youtube" ? `https://i.ytimg.com/vi/${resolved.id}/hqdefault.jpg` : undefined);
    player = (
      <button
        type="button"
        onClick={() => setStarted(true)}
        aria-label={`Reproduzir vídeo: ${video.title}`}
        className="group relative flex h-full w-full items-center justify-center"
      >
        {poster && <img
            src={poster}
            alt=""
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />}
        <span className="neo-box shadow-brutal-sm relative flex h-16 w-16 items-center justify-center bg-neo-yellow text-neo-black transition-transform group-hover:scale-110">
          <Play size={28} strokeWidth={3} fill="currentColor" aria-hidden="true" />
        </span>
      </button>
    );
  }

  return (
    <div>
      <div className={frame}>{player}</div>

      {videos.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Vídeos do projeto">
          {videos.map((v, i) => (
            <li key={v.src}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={i === index}
                className={cn(
                  "border-2 border-ink px-3 py-1 text-sm font-bold",
                  i === index ? "bg-neo-yellow text-neo-black" : "bg-surface text-ink hover:bg-neo-yellow hover:text-neo-black",
                )}
              >
                {v.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
