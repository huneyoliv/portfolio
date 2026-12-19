export type ProjectCategory = "desktop" | "webmobile" | "backend" | "tools";

export type Localized = { pt: string; en: string };

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  tagline: Localized;
  description: Localized;
  highlights: { pt: string[]; en: string[] };
  stack: string[];
  demoUrl?: string;
  codeUrl: string;
  images: ProjectImage[];
  /** Accent used by the schematic cover when there are no screenshots. */
  coverMotif: "mobile" | "map" | "download" | "terminal";
  year: string;
}

export const projects: Project[] = [
  {
    slug: "desky",
    name: "Desky",
    category: "desktop",
    tagline: {
      pt: "Foco que cabe na sua bancada",
      en: "Focus that fits your desk",
    },
    description: {
      pt: "Cliente desktop para a plataforma de estudos Yeolpumta (YPT), construído em Flutter. Reúne cronômetros de estudo, bloqueio de distrações, grupos em tempo real, flashcards com repetição espaçada e estatísticas avançadas para Windows, macOS e Linux.",
      en: "A Flutter desktop client for the Yeolpumta (YPT) study platform. It brings together study timers, distraction blocking, real-time study groups, spaced-repetition flashcards and advanced statistics for Windows, macOS and Linux.",
    },
    highlights: {
      pt: [
        "Cronômetros de estudo, modo foco e bloqueio de distrações",
        "Grupos de estudo em tempo real e rankings",
        "Flashcards com repetição espaçada e estatísticas",
        "Distribuição para Windows, macOS e Linux",
      ],
      en: [
        "Study timers, focus mode and distraction blocking",
        "Real-time study groups and rankings",
        "Spaced-repetition flashcards and statistics",
        "Shipped for Windows, macOS and Linux",
      ],
    },
    stack: ["Flutter", "Dart", "Desktop", "GitHub Actions"],
    demoUrl: "https://huneyoliv.github.io/desky/",
    codeUrl: "https://github.com/huneyoliv/desky",
    images: [
      {
        src: "/projects/desky/timer.webp",
        width: 1200,
        height: 675,
        alt: { pt: "Tela do cronômetro de foco do Desky", en: "Desky focus timer screen" },
      },
      {
        src: "/projects/desky/grupos.webp",
        width: 1200,
        height: 675,
        alt: { pt: "Tela de grupos de estudo do Desky", en: "Desky study groups screen" },
      },
      {
        src: "/projects/desky/rankings.webp",
        width: 1200,
        height: 675,
        alt: { pt: "Tela de rankings do Desky", en: "Desky rankings screen" },
      },
      {
        src: "/projects/desky/perfil.webp",
        width: 1200,
        height: 675,
        alt: { pt: "Tela de perfil do Desky", en: "Desky profile screen" },
      },
    ],
    coverMotif: "mobile",
    year: "2026",
  },
  {
    slug: "vematize",
    name: "Vematize",
    category: "backend",
    tagline: {
      pt: "Vendas e assinaturas no automático",
      en: "Sales and subscriptions on autopilot",
    },
    description: {
      pt: "Sistema de automação de vendas e gestão de assinaturas integrado a bots de Telegram e Discord. Back-end em Go para webhooks, NestJS com Clean Architecture para painel e bots, PostgreSQL, Redis e Docker Compose.",
      en: "A sales automation and subscription management system integrated with Telegram and Discord bots. A Go back-end handles webhooks, NestJS with Clean Architecture powers the panel and bots, backed by PostgreSQL, Redis and Docker Compose.",
    },
    highlights: {
      pt: [
        "Automação de vendas e gestão de assinaturas",
        "Bots de Telegram e Discord integrados ao checkout",
        "Go para webhooks e NestJS com Clean Architecture",
        "PostgreSQL 15, Redis 7 e Docker Compose",
      ],
      en: [
        "Sales automation and subscription management",
        "Telegram and Discord bots wired into checkout",
        "Go webhooks and NestJS with Clean Architecture",
        "PostgreSQL 15, Redis 7 and Docker Compose",
      ],
    },
    stack: ["Go", "NestJS", "React", "PostgreSQL", "Redis", "Docker", "TypeScript"],
    demoUrl: "https://huneyoliv.github.io/vematize/",
    codeUrl: "https://github.com/huneyoliv/vematize",
    images: [
      {
        src: "/projects/vematize/painel.webp",
        width: 1200,
        height: 592,
        alt: { pt: "Painel do Vematize", en: "Vematize dashboard" },
      },
      {
        src: "/projects/vematize/tela-2.webp",
        width: 1200,
        height: 592,
        alt: { pt: "Tela de assinaturas do Vematize", en: "Vematize subscriptions screen" },
      },
      {
        src: "/projects/vematize/tela-3.webp",
        width: 1200,
        height: 590,
        alt: { pt: "Tela de automação do Vematize", en: "Vematize automation screen" },
      },
      {
        src: "/projects/vematize/tela-4.webp",
        width: 1200,
        height: 592,
        alt: { pt: "Tela de vendas do Vematize", en: "Vematize sales screen" },
      },
    ],
    coverMotif: "terminal",
    year: "2026",
  },
  {
    slug: "ubus",
    name: "UBUS",
    category: "webmobile",
    tagline: {
      pt: "Mobilidade em um só monorepo",
      en: "Mobility in a single monorepo",
    },
    description: {
      pt: "Ecossistema de mobilidade urbana organizado em monorepo: aplicativo em Kotlin Multiplatform / Compose Multiplatform para Android e iOS, landing institucional e painel de gestão de frota e rotas em React + Tailwind, além de uma API central.",
      en: "An urban mobility ecosystem in a monorepo: a Kotlin Multiplatform / Compose Multiplatform app for Android and iOS, an institutional landing page and a fleet and routes management panel in React + Tailwind, plus a central API.",
    },
    highlights: {
      pt: [
        "App compartilhado em Kotlin Multiplatform (Android e iOS)",
        "Painel administrativo para frota e rotas",
        "Landing e manager em Vite + React + Tailwind",
        "Build e release do APK com GitHub Actions",
      ],
      en: [
        "Shared Kotlin Multiplatform app (Android and iOS)",
        "Admin panel for fleet and routes",
        "Landing and manager in Vite + React + Tailwind",
        "APK build and release pipelines with GitHub Actions",
      ],
    },
    stack: ["Kotlin", "Compose Multiplatform", "React", "Tailwind CSS", "Docker", "Nginx"],
    codeUrl: "https://github.com/huneyoliv/ubus",
    images: [],
    coverMotif: "map",
    year: "2026",
  },
  {
    slug: "tg-cloner",
    name: "TG Cloner",
    category: "webmobile",
    tagline: {
      pt: "Canais do Telegram clonados sem drama",
      en: "Telegram channels cloned without the drama",
    },
    description: {
      pt: "Aplicação web para clonar canais do Telegram com login por telefone e 2FA, seleção de canais, acompanhamento do progresso em tempo real e preservação de texto, imagens, vídeos e documentos. Construída com FastAPI, Telethon e Jinja2.",
      en: "A web application for cloning Telegram channels with phone and 2FA login, channel selection, live progress tracking and preservation of text, images, videos and documents. Built with FastAPI, Telethon and Jinja2.",
    },
    highlights: {
      pt: [
        "Autenticação com número de telefone e 2FA",
        "Clonagem para canais novos ou existentes",
        "Progresso em tempo real com tratamento de erros",
        "Rate limiting embutido contra restrições do Telegram",
      ],
      en: [
        "Phone and 2FA authentication",
        "Clone into new or existing channels",
        "Live progress with robust error handling",
        "Built-in rate limiting against Telegram restrictions",
      ],
    },
    stack: ["Python", "FastAPI", "Telethon", "Jinja2"],
    codeUrl: "https://github.com/huneyoliv/tg-cloner",
    images: [
      {
        src: "/projects/tg-cloner/canal.webp",
        width: 1200,
        height: 567,
        alt: { pt: "Seleção de canal de origem no TG Cloner", en: "Source channel selection in TG Cloner" },
      },
    ],
    coverMotif: "terminal",
    year: "2026",
  },
  {
    slug: "salavazia",
    name: "Sala Vazia",
    category: "tools",
    tagline: {
      pt: "O mapa vivo das salas da UFS",
      en: "A living map of UFS classrooms",
    },
    description: {
      pt: "Ferramenta de engenharia reversa e catalogação concorrente dos espaços físicos e horários de aula do SIGAA da Universidade Federal de Sergipe, com interface web própria para explorar salas vazias e planejar horários.",
      en: "A reverse-engineering and concurrent cataloguing tool for classrooms and class schedules from the Federal University of Sergipe's SIGAA system, with its own web interface to explore empty rooms and plan schedules.",
    },
    highlights: {
      pt: [
        "Varredura concorrente do SIGAA respeitando sessões JSF",
        "Catálogo de salas, horários e ocupação",
        "Interface web para explorar horários e salas vazias",
        "Testes automatizados para o extrator",
      ],
      en: [
        "Concurrent SIGAA scanning that respects JSF sessions",
        "Catalogue of rooms, schedules and occupancy",
        "Web interface to explore schedules and free rooms",
        "Automated tests for the extractor",
      ],
    },
    stack: ["Python", "Web", "Engenharia reversa", "Testes"],
    codeUrl: "https://github.com/huneyoliv/salavazia",
    images: [],
    coverMotif: "map",
    year: "2026",
  },
  {
    slug: "pdb-downloader",
    name: "PDB Downloader",
    category: "tools",
    tagline: {
      pt: "Downloads paralelos, sem limite de zip",
      en: "Parallel downloads, no zip ceiling",
    },
    description: {
      pt: "Biblioteca em Python e Node.js que automatiza o download de galerias do Pixeldrain e álbuns do Bunkr, com downloads paralelos, extração inteligente de links e decriptação integrada das URLs criptografadas do Bunkr.",
      en: "A dual-language Python and Node.js library that automates downloads from Pixeldrain galleries and Bunkr albums, featuring parallel downloads, smart link extraction and built-in decryption of Bunkr's encrypted URLs.",
    },
    highlights: {
      pt: [
        "Pacotes prontos para Python e Node.js",
        "Downloads concorrentes para maximizar banda",
        "Extração automática de galerias e álbuns",
        "Decriptação XOR dos links do Bunkr",
      ],
      en: [
        "Ready-to-use packages for Python and Node.js",
        "Concurrent downloads to maximize bandwidth",
        "Automatic gallery and album extraction",
        "XOR decryption of Bunkr links",
      ],
    },
    stack: ["Python", "Node.js", "TypeScript"],
    codeUrl: "https://github.com/huneyoliv/pdb-downloader",
    images: [],
    coverMotif: "download",
    year: "2026",
  },
];

export const categoryOrder: ProjectCategory[] = ["desktop", "webmobile", "backend", "tools"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
