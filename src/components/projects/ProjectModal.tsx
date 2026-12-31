import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Images,
  MousePointerClick,
  Play,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Project, ProjectTab } from "@/data/projects";
import { accentBg } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { Tag } from "@/components/ui/Tag";
import { VideoPanel } from "@/components/projects/VideoPanel";
import { DemoPanel } from "@/components/projects/DemoPanel";
import { GalleryPanel } from "@/components/projects/GalleryPanel";

interface Props {
  project: Project | null;
  initialTab?: ProjectTab;
  onClose: () => void;
}

export function ProjectModal({ project, initialTab, onClose }: Props) {
  return (
    <AnimatePresence>
      {project && (
        <ModalContent
          key={project.id}
          project={project}
          initialTab={initialTab}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

const tabs: { id: ProjectTab; label: string; icon: LucideIcon }[] = [
  { id: "video", label: "Vídeo", icon: Play },
  { id: "demo", label: "Testar", icon: MousePointerClick },
  { id: "fotos", label: "Fotos", icon: Images },
];

function ModalContent({
  project,
  initialTab,
  onClose,
}: {
  project: Project;
  initialTab?: ProjectTab;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  const available: Record<ProjectTab, boolean> = {
    video: (project.videos?.length ?? 0) > 0,
    demo: Boolean(project.demo),
    fotos: project.images.length > 0,
  };

  const [tab, setTab] = useState<ProjectTab>(
    initialTab ??
      (available.video ? "video" : available.demo ? "demo" : "fotos"),
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  const facts = [
    { label: "Status", value: project.status },
    { label: "Tipo", value: project.context },
    { label: "Equipe", value: project.team },
    { label: "Meu papel", value: project.role },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-neo-black/70 p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0, rotate: -1 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="neo-box shadow-brutal-lg relative max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-surface text-ink"
      >
        <div
          className={cn(
            "sticky top-0 z-10 flex items-start justify-between gap-4 border-b-3 border-ink p-5",
            accentBg[project.accent],
          )}
        >
          <div className="text-neo-black">
            <p className="text-xs font-bold uppercase">{project.category}</p>
            <h3
              id="modal-title"
              className="text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="neo-box neo-press shadow-brutal-sm flex h-10 w-10 shrink-0 items-center justify-center bg-neo-white text-neo-black"
          >
            <X size={20} strokeWidth={3} />
          </button>
        </div>

        <div className="space-y-8 p-5 sm:p-6">
          <div>
            <div
              role="tablist"
              aria-label="Conteúdo do projeto"
              className="mb-4 flex flex-wrap gap-3"
            >
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls="project-panel"
                  onClick={() => setTab(id)}
                  className={cn(
                    "neo-press shadow-brutal-sm inline-flex items-center gap-2 border-3 border-ink px-4 py-2 text-sm font-bold uppercase",
                    tab === id
                      ? "bg-neo-yellow text-neo-black"
                      : "bg-surface text-ink",
                    !available[id] && tab !== id && "border-dashed opacity-70",
                  )}
                >
                  <Icon size={16} strokeWidth={3} aria-hidden="true" />
                  {label}
                  {!available[id] && (
                    <span className="text-[10px] font-medium normal-case">
                      em breve
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id="project-panel"
              aria-labelledby={`tab-${tab}`}
            >
              {tab === "video" && <VideoPanel project={project} />}
              {tab === "demo" && <DemoPanel project={project} />}
              {tab === "fotos" && <GalleryPanel project={project} />}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-7">
              <section>
                <h4 className="mb-3 border-b-3 border-ink pb-1 text-sm font-bold uppercase">
                  Sobre o projeto
                </h4>
                <p className="max-w-[70ch] text-base font-medium leading-relaxed sm:text-lg">
                  {project.details ?? project.description}
                </p>
              </section>

              {project.features && project.features.length > 0 && (
                <section>
                  <h4 className="mb-3 border-b-3 border-ink pb-1 text-sm font-bold uppercase">
                    O que ele faz
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-base font-medium"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink bg-neo-lime text-neo-black"
                          aria-hidden="true"
                        >
                          <Check size={12} strokeWidth={4} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.techStack && project.techStack.length > 0 && (
                <section>
                  <h4 className="mb-3 border-b-3 border-ink pb-1 text-sm font-bold uppercase">
                    Como foi construído
                  </h4>
                  <ul className="space-y-3">
                    {project.techStack.map((item) => (
                      <li
                        key={item.name}
                        className="border-2 border-ink bg-surface p-3"
                      >
                        <div className="mb-1.5">
                          <Tag accent={project.accent}>{item.name}</Tag>
                        </div>
                        <p className="text-sm font-medium leading-relaxed sm:text-base">
                          {item.usage}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.technicalHighlights &&
                project.technicalHighlights.length > 0 && (
                  <section>
                    <h4 className="mb-3 border-b-3 border-ink pb-1 text-sm font-bold uppercase">
                      Decisões & destaques técnicos
                    </h4>
                    <ul className="space-y-2.5">
                      {project.technicalHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm font-medium leading-relaxed sm:text-base"
                        >
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 border-ink bg-neo-yellow text-neo-black"
                            aria-hidden="true"
                          >
                            <Terminal size={12} strokeWidth={3} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
            </div>

            <aside className="space-y-7">
              {facts.length > 0 && (
                <section>
                  <h4 className="mb-3 border-b-3 border-ink pb-1 text-sm font-bold uppercase">
                    Ficha
                  </h4>
                  <dl className="space-y-3">
                    {facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-xs font-bold uppercase opacity-70">
                          {fact.label}
                        </dt>
                        <dd className="text-base font-bold">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <section>
                <h4 className="mb-3 border-b-3 border-ink pb-1 text-sm font-bold uppercase">
                  Tecnologias
                </h4>
                <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Tag accent={project.accent}>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </section>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-press shadow-brutal-sm inline-flex items-center gap-2 border-3 border-ink bg-neo-black px-4 py-2 text-sm font-bold uppercase text-white"
                >
                  <Terminal size={16} strokeWidth={2.5} aria-hidden="true" />{" "}
                  Ver código no GitHub
                </a>
              )}
            </aside>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
