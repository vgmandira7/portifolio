import { useCallback, useState } from "react";
import { projects, type Project, type ProjectTab } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const [selected, setSelected] = useState<{ project: Project; tab?: ProjectTab } | null>(null);
  const open = useCallback((project: Project, tab?: ProjectTab) => setSelected({ project, tab }), []);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="projetos" className="mx-auto max-w-[1120px] scroll-mt-20 px-5 py-16">
      <SectionHeading number="02" title="Projetos de destaque" accent="sky" />

      <p className="-mt-4 mb-10 max-w-[60ch] text-base font-medium leading-relaxed text-ink sm:text-lg">
        Abra um projeto para ver o vídeo de apresentação, testar uma versão de demonstração e conhecer o que ele faz.
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onOpen={open} />
        ))}
      </div>

      <ProjectModal project={selected?.project ?? null} initialTab={selected?.tab} onClose={close} />
    </section>
  );
}
