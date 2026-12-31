import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EmptySlot } from "@/components/projects/EmptySlot";

export function GalleryPanel({ project }: { project: Project }) {
  const { images, title } = project;
  const total = images.length;
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  useEffect(() => {
    if (total < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setCurrent((c) => (c - 1 + total) % total);
      if (e.key === "ArrowRight") setCurrent((c) => (c + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [zoomed]);

  if (total === 0) {
    return (
      <EmptySlot
        icon={ImageOff}
        title="Fotos em breve"
        text="As telas deste projeto serão adicionadas aqui."
      />
    );
  }

  return (
    <div>
      <div className="relative border-3 border-ink bg-neo-black">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label={`Ampliar ${title} — imagem ${current + 1} de ${total}`}
          className="block w-full cursor-zoom-in"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={images[current]}
              src={images[current]}
              alt={`${title} — imagem ${current + 1} de ${total}`}
              width={1920}
              height={1080}
              className="mx-auto max-h-[64vh] min-h-[260px] w-full object-contain sm:min-h-[360px]"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.18 }}
            />
          </AnimatePresence>
        </button>

        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label="Abrir em tela cheia"
          className="neo-box neo-press shadow-brutal-sm absolute right-3 top-3 inline-flex items-center gap-1.5 bg-neo-white px-2.5 py-1.5 text-xs font-bold uppercase text-neo-black"
        >
          <Maximize2 size={14} strokeWidth={3} aria-hidden="true" />
          <span className="hidden sm:inline">Ampliar</span>
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Imagem anterior"
              className="neo-box neo-press shadow-brutal-sm absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-neo-yellow text-neo-black"
            >
              <ChevronLeft size={22} strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próxima imagem"
              className="neo-box neo-press shadow-brutal-sm absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-neo-yellow text-neo-black"
            >
              <ChevronRight size={22} strokeWidth={3} />
            </button>
            <span className="absolute bottom-3 right-3 border-2 border-ink bg-neo-yellow px-2 py-0.5 font-mono text-xs font-bold text-neo-black">
              {current + 1}/{total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Ver imagem ${i + 1}`}
                aria-current={i === current}
                className={cn(
                  "block w-full border-3 border-ink transition-opacity",
                  i === current
                    ? "opacity-100 shadow-brutal-sm"
                    : "opacity-50 hover:opacity-100",
                )}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {zoomed && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${title} — imagem ampliada ${current + 1} de ${total}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setZoomed(false)}
                className="fixed inset-0 z-[90] flex items-center justify-center bg-neo-black/90 p-4 sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  aria-label="Fechar imagem ampliada"
                  className="neo-box neo-press shadow-brutal-sm fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center bg-neo-white text-neo-black sm:right-6 sm:top-6"
                >
                  <X size={22} strokeWidth={3} />
                </button>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[88vh] max-w-[92vw] items-center justify-center"
                >
                  <motion.img
                    key={`zoom-${images[current]}`}
                    src={images[current]}
                    alt={`${title} — imagem ${current + 1} de ${total}`}
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.96, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="max-h-[88vh] max-w-[92vw] border-3 border-ink bg-neo-black object-contain shadow-brutal-lg"
                  />

                  {total > 1 && (
                    <span className="absolute bottom-3 right-3 border-2 border-ink bg-neo-yellow px-2.5 py-0.5 font-mono text-xs font-bold text-neo-black">
                      {current + 1}/{total}
                    </span>
                  )}
                </div>

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prev();
                      }}
                      aria-label="Imagem anterior"
                      className="neo-box neo-press shadow-brutal-sm fixed left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-neo-yellow text-neo-black sm:left-6"
                    >
                      <ChevronLeft size={24} strokeWidth={3} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        next();
                      }}
                      aria-label="Próxima imagem"
                      className="neo-box neo-press shadow-brutal-sm fixed right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-neo-yellow text-neo-black sm:right-6"
                    >
                      <ChevronRight size={24} strokeWidth={3} />
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
