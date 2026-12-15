import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EmptySlot } from "@/components/projects/EmptySlot";

/** Aba "Fotos": imagem grande, setas, miniaturas e navegação pelo teclado. */
export function GalleryPanel({ project }: { project: Project }) {
  const { images, title } = project;
  const total = images.length;
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  // as setas do teclado só funcionam enquanto esta aba está aberta
  useEffect(() => {
    if (total < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setCurrent((c) => (c - 1 + total) % total);
      if (e.key === "ArrowRight") setCurrent((c) => (c + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  if (total === 0) {
    return <EmptySlot icon={ImageOff} title="Fotos em breve" text="As telas deste projeto serão adicionadas aqui." />;
  }

  return (
    <div>
      <div className="relative border-3 border-ink bg-neo-black">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={images[current]}
            src={images[current]}
            alt={`${title} — imagem ${current + 1} de ${total}`}
            width={1200}
            height={900}
            className="aspect-[4/3] max-h-[46vh] w-full object-contain"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.18 }}
          />
        </AnimatePresence>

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
                  i === current ? "opacity-100 shadow-brutal-sm" : "opacity-50 hover:opacity-100",
                )}
              >
                <img src={src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
