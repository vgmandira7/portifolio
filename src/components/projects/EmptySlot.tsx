import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Espaço reservado para conteúdo que ainda não foi adicionado. */
export function EmptySlot({ icon: Icon, title, text }: Props) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 border-3 border-dashed border-ink p-8 text-center">
      <Icon size={36} strokeWidth={2} aria-hidden="true" />
      <p className="text-lg font-bold uppercase">{title}</p>
      <p className="max-w-sm text-sm font-medium">{text}</p>
    </div>
  );
}
