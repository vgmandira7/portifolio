import type { Accent } from "@/lib/accent";

/** Abas da janela de detalhes. */
export type ProjectTab = "video" | "demo" | "fotos";

export interface ProjectVideo {
  /** nome do vídeo (aparece só se o projeto tiver mais de um) */
  title: string;
  /**
   * Pode ser:
   *  - arquivo em /public/projects  → "/projects/luna-apresentacao.mp4"
   *  - link do YouTube (público ou não listado) → "https://youtu.be/XXXXXXXXXXX"
   *  - link de embed (Loom, Vimeo...) → "https://www.loom.com/embed/..."
   */
  src: string;
  /** imagem de capa do vídeo (opcional) em /public/projects */
  poster?: string;
  /** true para gravação de tela de celular (vídeo em pé) */
  vertical?: boolean;
}

export interface DemoAccount {
  /** ex.: "Cliente", "Barbeiro", "Aluno" */
  role: string;
  user: string;
  password: string;
}

export interface ProjectDemo {
  /** endereço da versão de testes já publicada */
  url: string;
  /** "phone" para apps mobile, "browser" para sites/sistemas web (padrão) */
  device?: "phone" | "browser";
  /** contas prontas para a pessoa entrar e mexer */
  accounts?: DemoAccount[];
  /** aviso curto: "o servidor pode demorar 30s para acordar", "dados são fictícios"... */
  note?: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  /** texto curto do cartão */
  description: string;
  /** texto longo exibido na janela de detalhes (opcional) */
  details?: string;
  /** lista "O que ele faz" — frases curtas, uma funcionalidade por item */
  features?: string[];
  /** contexto: "Projeto Integrador", "TCC", "Projeto pessoal", "Freelance"... */
  context?: string;
  /** "Individual", "Em equipe (4 pessoas)"... */
  team?: string;
  /** o que VOCÊ fez no projeto: "Back-end e API", "Mobile e design"... */
  role?: string;
  tags: string[];
  /** cor do bloco de imagem e das tags */
  accent: Accent;
  status?: "Concluído" | "Em desenvolvimento";
  /** deixe vazio se o repositório for privado */
  githubUrl?: string;
  /** imagens em /public/projects — a primeira vira a capa */
  images: string[];
  /** vídeos de apresentação (opcional) */
  videos?: ProjectVideo[];
  /** versão de testes para a pessoa mexer (opcional) */
  demo?: ProjectDemo;
  /** projeto grande da primeira linha */
  featured?: boolean;
}

/**
 * COMO ADICIONAR CONTEÚDO A UM PROJETO
 * ------------------------------------
 * Fotos   → coloque o .webp em /public/projects e inclua o caminho em `images`.
 * Vídeo   → descomente `videos` e troque o `src` (arquivo .mp4 ou link do YouTube).
 * Demo    → descomente `demo` e coloque o link da versão de testes publicada.
 *           Se o sistema tiver login, preencha `accounts` com contas de teste.
 * Enquanto `videos` e `demo` não existirem, o site mostra "em breve" no lugar.
 *
 * Para criar outro projeto: copie um objeto inteiro, troque os dados e o `id`.
 */
export const projects: Project[] = [
  // {
  //   id: "precobom",
  //   category: "Sistema de logística",
  //   title: "Preço Bom",
  //   description:
  //     "API em Node/Express com banco PostGIS, app mobile para motoristas e PWA para o caixa. Foco em rastreamento GPS em tempo real e gestão de frota.",
  //   tags: ["Node.js", "Express", "PostGIS", "React Native", "PWA"],
  //   accent: "yellow",
  //   status: "Em desenvolvimento",
  //   images: [],
  //   featured: true,
  // },
  {
    id: "luna",
    category: "Plataforma educacional com IA",
    title: "Luna",
    description:
      "Plataforma educacional com IA para crianças com TDAH que adapta planos de aula dinamicamente ao ritmo e às necessidades de cada uma delas.",
    details:
      "Aplicativo mobile educacional em desenvolvimento para auxiliar crianças com TDAH no ambiente escolar. A personalização de atividades e planos de aula parte do hiperfoco do aluno, tornando o aprendizado mais engajador e adaptado, com acompanhamento de desempenho por professores e responsáveis.",
    features: [
      "Adapta o plano de aula ao ritmo e às necessidades de cada criança",
      "Cria atividades a partir do hiperfoco do aluno",
      "Acompanhamento de desempenho para professores e responsáveis",
      "Login institucional com e-mail e RA",
    ],
    context: "Projeto Integrador da faculdade",
    team: "Em equipe",
    // role: "Back-end, API e integração com IA",
    tags: ["Python", "IA", "API REST", "MongoDB"],
    accent: "mint",
    status: "Em desenvolvimento",
    githubUrl: "https://github.com/LunaSquad/Luna-Mobile.git",
    images: [
      "/projects/luna-1.webp",
      "/projects/luna-2.webp",
      "/projects/luna-3.webp",
      "/projects/luna-4.webp",
    ],
    // videos: [
    //   { title: "Apresentação do Luna", src: "https://youtu.be/XXXXXXXXXXX" },
    //   { title: "Gravação de tela", src: "/projects/luna-tela.mp4", vertical: true },
    // ],
    // demo: {
    //   url: "https://luna-demo.seudominio.com",
    //   device: "phone",
    //   accounts: [{ role: "Professor", user: "professor@teste.com", password: "123456" }],
    //   note: "Os dados desta versão são fictícios.",
    // },
  },

  // {
  //   id: "stok",
  //   category: "WMS mobile",
  //   title: "Stok",
  //   description:
  //     "Aplicativo mobile WMS para contagem e gestão de inventário de armazéns, com leitura rápida e sincronização confiável.",
  //   tags: ["React Native", "Expo", "Node.js", "Prisma"],
  //   accent: "sky",
  //   images: [],
  // },
  {
    id: "barbearia",
    category: "Agendamento & gestão",
    title: "Barbearia Mandira",
    description:
      "Sistema web de agendamento: o barbeiro gerencia cortes, horários e clientes, e o cliente marca o horário online.",
    details:
      "Sistema web de agendamento para barbearia, onde o barbeiro pode gerenciar cortes, horários e clientes, enquanto os usuários realizam agendamentos online.",
    features: [
      "Cliente se identifica só com nome e telefone, sem criar conta",
      "Escolha do serviço: cabelo, barba, combo ou sobrancelha",
      "Cliente marca o horário que cabe na sua agenda",
      "Barbeiro gerencia cortes, horários e clientes",
      "Atalho para contato pelo WhatsApp",
    ],
    // context: "Projeto pessoal",
    // team: "Individual",
    // role: "Projeto completo: front-end, back-end e banco de dados",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    accent: "coral",
    status: "Em desenvolvimento",
    githubUrl: "https://github.com/vgmandira7/BarbeariaMandira",
    images: [
      "/projects/barbearia-1.webp",
      "/projects/barbearia-2.webp",
      "/projects/barbearia-3.webp",
      "/projects/barbearia-4.webp",
    ],
    // videos: [{ title: "Como funciona", src: "https://youtu.be/XXXXXXXXXXX" }],
    // demo: {
    //   url: "https://barbearia-demo.seudominio.com",
    //   device: "browser",
    //   accounts: [
    //     { role: "Barbeiro", user: "barbeiro@teste.com", password: "123456" },
    //   ],
    //   note: "Pode levar alguns segundos para carregar na primeira vez.",
    // },
  },
  {
    id: "fitvale",
    category: "Academia & treinos",
    title: "FitVale",
    description:
      "App mobile de gestão de academias: alunos, aulas, treinos personalizados e comunicação com instrutores.",
    details:
      "Aplicativo mobile desenvolvido em equipe como Trabalho de Conclusão de Curso (TCC), voltado ao gerenciamento de academias: controle de alunos, organização de aulas, montagem de treinos personalizados e comunicação com instrutores.",
    features: [
      "Controle de alunos da academia",
      "Organização das aulas",
      "Montagem de treinos personalizados",
      "Comunicação direta com os instrutores",
    ],
    context: "Trabalho de Conclusão de Curso (TCC)",
    team: "Em equipe",
    // role: "Mobile (React Native) e telas do app",
    tags: ["React Native", "Expo", "PHP", "SQL"],
    accent: "orange",
    status: "Concluído",
    images: [
      "/projects/fitvale-1.webp",
      "/projects/fitvale-2.webp",
      "/projects/fitvale-3.webp",
      "/projects/fitvale-4.webp",
    ],
    // videos: [{ title: "Apresentação do FitVale", src: "/projects/fitvale.mp4", vertical: true }],
    // demo: { url: "https://fitvale-demo.seudominio.com", device: "phone" },
  },
];
