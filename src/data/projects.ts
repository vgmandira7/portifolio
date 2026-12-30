import type { Accent } from "@/lib/accent";

export type ProjectTab = "video" | "demo" | "fotos";

export interface ProjectVideo {
  title: string;
  src: string;
  poster?: string;
  vertical?: boolean;
}

export interface DemoAccount {
  role: string;
  user: string;
  password: string;
}

export interface ProjectDemo {
  url: string;
  device?: "phone" | "browser";
  accounts?: DemoAccount[];
  note?: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  details?: string;
  features?: string[];
  context?: string;
  team?: string;
  role?: string;
  tags: string[];
  accent: Accent;
  status?: "Concluído" | "Em desenvolvimento" | "Em refatoração";
  githubUrl?: string;
  images: string[];
  videos?: ProjectVideo[];
  demo?: ProjectDemo;
  featured?: boolean;
}

export const projects: Project[] = [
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
    role: "Desenvolvimento do aplicativo mobile",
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
    videos: [
      {
        title: "Pitch do Projeto Luna",
        src: "https://youtu.be/e_SKzIp9HM8",
      },
    ],
  },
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
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    accent: "coral",
    status: "Em desenvolvimento",
    images: [
      "/projects/barbearia-1.webp",
      "/projects/barbearia-2.webp",
      "/projects/barbearia-3.webp",
      "/projects/barbearia-4.webp",
    ],
  },
  {
    id: "fitvale",
    category: "Academia & treinos",
    title: "FitVale",
    description:
      "App mobile de gestão de academias em processo de refatoração (v2): treinos personalizados, perfis separados, chat no servidor e controle de mensalidades.",
    details:
      "Aplicativo mobile iniciado em equipe como Trabalho de Conclusão de Curso (TCC) e atualmente em processo de refatoração (v2). A nova versão reestrutura a arquitetura do app e da API, trazendo navegação separada para aluno, instrutor e administração, temas claro e escuro, chat no servidor e gestão de mensalidades.",
    features: [
      "Em processo de refatoração (v2) de arquitetura, interface e API",
      "Perfis e abas separadas para aluno, instrutor e administração",
      "Montagem de treinos personalizados, treinos prontos e pedidos de ficha",
      "Chat persistido no servidor com instrutores e canal da administração",
      "Controle e confirmação de mensalidades e moderação de feedbacks",
    ],
    context: "Trabalho de Conclusão de Curso (TCC) — em refatoração",
    team: "Em equipe",
    tags: ["React Native", "Expo", "PHP", "SQL"],
    accent: "orange",
    status: "Em refatoração",
    images: [
      "/projects/fitvale-1.webp",
      "/projects/fitvale-2.webp",
      "/projects/fitvale-3.webp",
      "/projects/fitvale-4.webp",
    ],
  },
];
