import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, MousePointerClick, Play, RotateCcw } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EmptySlot } from "@/components/projects/EmptySlot";

/** Aba "Testar": versão de testes dentro de uma moldura de celular ou de navegador. */
export function DemoPanel({ project }: { project: Project }) {
  const demo = project.demo;
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);

  if (!demo) {
    return (
      <EmptySlot
        icon={MousePointerClick}
        title="Demo em breve"
        text="Em breve você poderá abrir uma versão de testes e mexer neste projeto aqui mesmo."
      />
    );
  }

  const phone = demo.device === "phone";
  const hostname = (() => {
    try {
      return new URL(demo.url).host;
    } catch {
      return demo.url;
    }
  })();

  const start = () => {
    setStarted(true);
    setRun((r) => r + 1);
  };

  const content = started ? (
    <iframe
      key={run}
      title={`Demonstração de ${project.title}`}
      src={demo.url}
      className="h-full w-full bg-white"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
    />
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-paper p-6 text-center text-ink">
      <button
        type="button"
        onClick={start}
        className="neo-box neo-press shadow-brutal-sm inline-flex items-center gap-2 bg-neo-lime px-5 py-3 font-bold uppercase text-neo-black"
      >
        <Play size={18} strokeWidth={3} fill="currentColor" aria-hidden="true" /> Iniciar demo
      </button>
      <p className="max-w-[220px] text-xs font-medium">A demonstração só carrega quando você clica.</p>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
      <div className="space-y-4">
        <ol className="space-y-3 text-sm font-medium">
          {[
            "Clique em “Iniciar demo”.",
            demo.accounts?.length ? "Entre com uma das contas de teste abaixo." : "Navegue e teste as telas.",
            "Pode mexer à vontade: é uma versão só para testes.",
          ].map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center border-2 border-ink bg-neo-yellow font-mono text-xs font-bold text-neo-black">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>

        {demo.accounts?.map((account) => (
          <div key={account.role} className="border-3 border-ink bg-surface p-3">
            <p className="mb-2 text-xs font-bold uppercase">Conta: {account.role}</p>
            <CopyField label="Usuário" value={account.user} />
            <CopyField label="Senha" value={account.password} />
          </div>
        ))}

        {demo.note && <p className="border-l-4 border-neo-yellow pl-3 text-sm font-medium">{demo.note}</p>}

        <div className="flex flex-wrap gap-2">
          {started && (
            <button
              type="button"
              onClick={start}
              className="neo-press shadow-brutal-sm inline-flex items-center gap-2 border-3 border-ink bg-surface px-3 py-2 text-xs font-bold uppercase text-ink"
            >
              <RotateCcw size={14} strokeWidth={3} aria-hidden="true" /> Reiniciar
            </button>
          )}
          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-press shadow-brutal-sm inline-flex items-center gap-2 border-3 border-ink bg-surface px-3 py-2 text-xs font-bold uppercase text-ink"
          >
            <ExternalLink size={14} strokeWidth={3} aria-hidden="true" /> Abrir em nova aba
          </a>
        </div>
      </div>

      {phone ? (
        <div className="mx-auto w-full max-w-[280px] rounded-[2.2rem] border-3 border-ink bg-neo-black p-2.5 shadow-brutal-sm">
          <div className="aspect-[9/18] overflow-hidden rounded-[1.6rem] bg-white">{content}</div>
        </div>
      ) : (
        <div className="border-3 border-ink bg-surface shadow-brutal-sm">
          <div className="flex items-center gap-2 border-b-3 border-ink bg-neo-yellow px-3 py-2 text-neo-black">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 border-2 border-ink bg-neo-red" />
              <span className="h-3 w-3 border-2 border-ink bg-neo-white" />
              <span className="h-3 w-3 border-2 border-ink bg-neo-lime" />
            </span>
            <span className="truncate border-2 border-ink bg-neo-white px-2 py-0.5 font-mono text-xs">{hostname}</span>
          </div>
          <div className={cn("aspect-[4/3] w-full sm:aspect-[16/10]")}>{content}</div>
        </div>
      )}
    </div>
  );
}

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      /* sem permissão para copiar: a pessoa ainda consegue selecionar o texto */
    }
  };

  return (
    <div className="mt-1.5 flex items-center justify-between gap-2 text-sm">
      <span className="font-medium">
        {label}: <span className="select-all font-mono font-bold">{value}</span>
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copiar ${label.toLowerCase()}`}
        className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-ink bg-neo-yellow text-neo-black"
      >
        {copied ? <Check size={14} strokeWidth={3} /> : <Copy size={14} strokeWidth={3} />}
      </button>
    </div>
  );
}
