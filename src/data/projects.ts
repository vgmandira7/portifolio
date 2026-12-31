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

export interface ProjectTech {
  name: string;
  usage: string;
}

export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  details?: string;
  features?: string[];
  techStack?: ProjectTech[];
  technicalHighlights?: string[];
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
    role: "Desenvolvimento Mobile e back-end/IA dedicados ao app",
    tags: ["React Native", "Expo", "Python", "IA", "API REST", "MongoDB"],
    techStack: [
      {
        name: "React Native & Expo",
        usage:
          "Arquitetura do app mobile com Expo Router, gerenciamento global de sessão via Context API (login institucional por e-mail e RA), componentização orientada a props e consumo centralizado da API REST com Axios.",
      },
      {
        name: "API REST",
        usage:
          "Comunicação cliente-servidor via endpoints HTTP/JSON para autenticação institucional, gestão de turmas e perfis de alunos, persistência de respostas e entrega dinâmica das atividades personalizadas ao app.",
      },
      {
        name: "Python & IA Generativa",
        usage:
          "Pipeline em Python com modelos de linguagem e engenharia de prompts para reestruturar planos de aula padrão em exercícios adaptados ao hiperfoco e ao nível de engajamento de cada aluno.",
      },
      {
        name: "MongoDB",
        usage:
          "Modelagem orientada a documentos para persistir esquemas flexíveis de atividades geradas dinamicamente, interesses de hiperfoco, perfis institucionais e histórico de desempenho.",
      },
    ],
    technicalHighlights: [
      "Centralização do estado do usuário autenticado via Context API para manter sessão, perfil e dados acadêmicos consistentes entre telas.",
      "Separação da camada de serviços HTTP (Axios) para desacoplar chamadas de API da interface e facilitar manutenção de rotas.",
      "Interface projetada para reduzir sobrecarga visual, priorizando leitura clara e navegação direta para alunos, professores e responsáveis.",
    ],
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
    context: "Projeto freelance",
    team: "Individual",
    role: "Desenvolvimento Full-Stack (Front-end, API e Banco de Dados)",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    techStack: [
      {
        name: "React & Vite",
        usage:
          "Interface web responsiva (mobile-first) com fluxo guiado de agendamento em etapas para o cliente e painel operacional para o barbeiro gerenciar serviços, agenda diária e clientes.",
      },
      {
        name: "Node.js & Express",
        usage:
          "API REST responsável pelas regras de negócio da agenda, validação de conflitos, cálculo de disponibilidade conforme a duração de cada serviço e operações CRUD do painel administrativo.",
      },
      {
        name: "MongoDB",
        usage:
          "Persistência orientada a documentos para armazenar agendamentos, catálogo de serviços e histórico de clientes, estruturada para consultas rápidas por data e horário.",
      },
    ],
    technicalHighlights: [
      "Fluxo de agendamento sem fricção (sem cadastro ou senha), mantendo validação de disponibilidade e bloqueio de choque de horários no back-end.",
      "Integração direta com WhatsApp via atalho dinâmico, conectando a automação da agenda ao canal de atendimento já utilizado no dia a dia.",
      "Separação clara entre a experiência pública de marcação e o painel de gestão do barbeiro dentro da mesma aplicação.",
    ],
    accent: "coral",
    status: "Concluído",
    images: [
      "/projects/barbearia-1.webp",
      "/projects/barbearia-2.webp",
      "/projects/barbearia-3.webp",
      "/projects/barbearia-4.webp",
    ],
    videos: [
      {
        title: "Demonstração do sistema",
        src: "https://drive.google.com/file/d/1ZKzYxwRFojBoqoRDc7hxxiq6FunRZW63/preview",
        poster: "/projects/barbearia-1.webp",
      },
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
    role: "Desenvolvimento Mobile e Back-end (refatoração v2)",
    tags: ["React Native", "Expo", "PHP", "SQL"],
    techStack: [
      {
        name: "React Native & Expo",
        usage:
          "Reestruturação do aplicativo mobile na v2 com fluxos de navegação segregados por perfil (aluno, instrutor e admin), suporte a temas claro/escuro via ThemeContext e padronização visual de componentes.",
      },
      {
        name: "PHP (API REST)",
        usage:
          "Back-end responsável pelo controle de autenticação e permissões por perfil, gestão de fichas e pedidos de treino, confirmação de mensalidades, moderação de feedbacks e rotas do chat.",
      },
      {
        name: "SQL (MySQL)",
        usage:
          "Modelagem relacional normalizada para gerenciar usuários, treinos personalizados, histórico de mensagens do chat persistido no servidor e controle financeiro de mensalidades.",
      },
    ],
    technicalHighlights: [
      "Refatoração arquitetural (v2) reorganizando camadas do app e da API para reduzir acoplamento e facilitar evolução contínua.",
      "Separação de abas e permissões por nível de acesso (aluno, instrutor e administração), evitando exposição de telas e ações indevidas.",
      "Persistência própria das mensagens do chat no servidor e banco SQL, centralizando o histórico de comunicação entre alunos, instrutores e gestão.",
    ],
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
