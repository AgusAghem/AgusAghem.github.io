import type { Locale } from '../context/LocaleContext';

export interface ProjectMediaItem {
  id: string;
  type: 'image' | 'video';
  title: string;
  caption: string;
  /** Replace with real path in `public/media/...` (e.g. `/media/nexo/agent-chat.png`) when ready. */
  src?: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  contextBadge: string;
  visibilityBadge: string;
  summary: string;
  problemContext: string;
  keyFeatures: string[];
  architectureHighlights: string[];
  stack: string[];
  liveDemoUrl?: string;
  media: ProjectMediaItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
  url: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioContent {
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    themeToLight: string;
    themeToDark: string;
  };
  hero: {
    name: string;
    headline: string;
    tagline: string;
    location: string;
  };
  about: string[];
  sections: {
    aboutTitle: string;
    experienceTitle: string;
    educationTitle: string;
    projectsTitle: string;
    skillsTitle: string;
    openCaseStudy: string;
    closeCaseStudy: string;
    problemLabel: string;
    featuresLabel: string;
    architectureLabel: string;
    mediaLabel: string;
    mediaMockupNotice: string;
    liveDemoLabel: string;
  };
  projects: ProjectCaseStudy[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  footer: {
    note: string;
    emailCta: string;
  };
}

export const portfolioContent: Record<Locale, PortfolioContent> = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
    },
    hero: {
      name: 'Agustín María Aghem',
      headline: 'Backend, System Design & Applied AI',
      tagline:
        'I design modular .NET and TypeScript systems, relational data architectures, and reliable AI tool-calling workflows.',
      location: 'Córdoba, Argentina · Computer Engineering (2027)',
    },
    about: [
      'I am a final-year Computer Engineering student at Universidad Blas Pascal focused on system design, backend architecture, and relational data modeling across .NET, TypeScript, and PostgreSQL.',
      'Currently at Nexo Kinetics, I work on the Nexo IA tool-calling agent subsystem and Nexo CRM automations inside the ErgoLab platform—designing LLM orchestration backed by read-only SQL views, row-level security, and human-confirmed actions.',
      'Outside industry work, I build modular full-stack systems like Football Manager System (.NET + React) and data-driven desktop tools like StockForecastingApp (Python + Polars + Prophet).',
    ],
    sections: {
      aboutTitle: 'About',
      experienceTitle: 'Experience',
      educationTitle: 'Education',
      projectsTitle: 'Selected Projects',
      skillsTitle: 'Technical Skills',
      openCaseStudy: 'Inspect case study',
      closeCaseStudy: 'Close (Esc)',
      problemLabel: 'Context & Problem',
      featuresLabel: 'Key Features',
      architectureLabel: 'Why It Was Built This Way',
      mediaLabel: 'Screens & Workflow Previews',
      mediaMockupNotice: 'Mockup placeholder — ready for real screenshots & workflow videos.',
      liveDemoLabel: 'Live Demo',
    },
    projects: [
      {
        id: 'nexo-ia-crm',
        title: 'Nexo IA & Nexo CRM (ErgoLab)',
        contextBadge: 'Nexo Kinetics',
        visibilityBadge: 'Private Repo',
        summary:
          'Tool-calling AI assistant subsystem and CRM automation workflows inside a sports biomechanics and athlete-monitoring platform.',
        problemContext:
          'Coaches needed fast answers from athlete test histories, attendance, and schedules without exposing raw database tables or letting an LLM mutate records unguarded.',
        keyFeatures: [
          'Natural-language querying over athlete profiles, jump tests, bilateral asymmetries, and calendar bookings.',
          'Inline visual analysis cards (ranking, z-score, distribution) rendered on the ErgoLab desktop client.',
          'Multi-action write proposals (`propose_actions`) requiring a single explicit coach confirmation before execution.',
          'CRM automation views and trial profile pipelines supporting coach onboarding and follow-ups.',
        ],
        architectureHighlights: [
          'Isolated the LLM behind 14+ read-only PostgreSQL views (`nexo_ai` schema) running inside read-only transactions with `app.coach_id` session context and Row-Level Security.',
          'Enforced SQL guardrails and strict tool schemas (`run_sql`, `analysis`, `propose_actions`, `respond`) on Supabase Edge Functions so write actions never bypass user confirmation.',
          'Shared one backend edge function across both Desktop and Coach clients, gating desktop-only HTML/SVG chart tools via explicit capability flags.',
        ],
        stack: ['TypeScript', 'React', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
        media: [
          {
            id: 'nexo-screen-1',
            type: 'image',
            title: 'Nexo IA Assistant & Inline Jump Analysis',
            caption: 'Mockup slot: Desktop chat panel rendering z-score / asymmetry comparison cards.',
          },
          {
            id: 'nexo-video-1',
            type: 'video',
            title: 'Confirmed Multi-Action Workflow',
            caption: 'Mockup slot: Coach asking Nexo IA to schedule sessions and confirming `propose_actions`.',
          },
          {
            id: 'nexo-screen-2',
            type: 'image',
            title: 'Nexo CRM Automation & Trial Profiles',
            caption: 'Mockup slot: CRM pipeline views and automated follow-up triggers.',
          },
        ],
      },
      {
        id: 'fms',
        title: 'Football Manager System (FMS)',
        contextBadge: 'Full-Stack Architecture',
        visibilityBadge: 'Private Repo',
        summary:
          'Modular monolith backend in .NET paired with a React + TypeScript frontend for managing football leagues, teams, matches, and player statistics.',
        problemContext:
          'Designed to practice clean domain boundaries in .NET without premature microservices overhead, keeping API contracts and frontend slices tightly aligned.',
        keyFeatures: [
          'Dedicated domain modules for Identity, League, Match, Statistics, and Team management.',
          'Role-based access flows and OpenAPI-documented REST endpoints.',
          'Interactive league tables, match scheduling, and team management views in React + TypeScript.',
          'Containerized deployment setup with Docker Compose and Caddy reverse proxy.',
        ],
        architectureHighlights: [
          'Chose a Modular Monolith in .NET (`FMS.SharedKernel` + isolated module projects) to get strong domain encapsulation with single-process simplicity.',
          'Backed the API with dedicated `FMS.UnitTests` and `FMS.IntegrationTests` plus an exported `openapi/v1.json` contract as the single source of truth for the frontend.',
          'Structured the React + Vite frontend with Feature-Sliced Design, strict TypeScript DTO contracts, TanStack Query, and Vitest + MSW HTTP tests.',
        ],
        stack: ['C#', '.NET', 'PostgreSQL / SQL', 'React', 'TypeScript', 'Vite', 'Vitest', 'Docker'],
        media: [
          {
            id: 'fms-screen-1',
            type: 'image',
            title: 'League & Standings Dashboard',
            caption: 'Mockup slot: Main league overview with standings, fixtures, and role-based navigation.',
          },
          {
            id: 'fms-video-1',
            type: 'video',
            title: 'Match Creation & Live Stats Flow',
            caption: 'Mockup slot: End-to-end match recording flow hitting the .NET API.',
          },
        ],
      },
      {
        id: 'stock-forecasting',
        title: 'StockForecastingApp',
        contextBadge: 'Academic Capstone · UBP',
        visibilityBadge: 'Private Repo',
        summary:
          'Desktop demand-forecasting and inventory replenishment system connecting ERP sales history to declarative data pipelines and time-series models.',
        problemContext:
          'Distributors with thousands of SKUs struggle with stockouts on seasonal items and overstock on sporadic spare parts when relying on manual averages.',
        keyFeatures: [
          'Multi-horizon demand forecasting (1–12 months) with 80% confidence intervals and interactive vector charts.',
          'Automatic stockout urgency ranking (Critical, High, Preventive) with CSV purchase-order export.',
          'Big Data inspection panel showing Syntetos-Boylan classification, Pareto ABC curves, and Polars execution plans.',
          'ERP REST API ingestion plus SQLite and ZSTD-compressed Apache Parquet portability.',
        ],
        architectureHighlights: [
          'Used Polars `LazyFrame` pipelines (`.pipe()`) instead of eager Pandas loops to process thousands of SKUs and multi-year daily movements declaratively.',
          'Matched forecasting algorithms to each SKU profile: Meta Prophet (>3 years seasonal history), Scikit-learn Ridge regression (medium/stable), and Croston-SBA (intermittent demand).',
          'Built custom HiDPI vector charts in PySide6 (`QPainter`) with wheel zoom and pan, maintaining binary `.NET Ticks` compatibility with legacy `.db3` SQLite files.',
        ],
        stack: ['Python 3.12', 'Polars', 'Meta Prophet', 'Scikit-learn', 'PySide6 (Qt6)', 'SQLite', 'Parquet'],
        media: [
          {
            id: 'sf-screen-1',
            type: 'image',
            title: 'Product Forecast & 80% Confidence Chart',
            caption: 'Mockup slot: Custom QPainter historical + forecast chart with accuracy gauge.',
          },
          {
            id: 'sf-video-1',
            type: 'video',
            title: 'Stockout Detection & Polars Pipeline',
            caption: 'Mockup slot: Filtering critical SKUs and inspecting the LazyFrame physical plan.',
          },
        ],
      },
    ],
    experience: [
      {
        role: 'Software Developer — Full Stack & AI (Internship → Ongoing)',
        company: 'Nexo Kinetics',
        period: 'SEP 2026 — PRESENT',
        location: 'Córdoba, Argentina',
        bullets: [
          'Architected and integrated the Nexo IA tool-calling agent subsystem on Supabase Edge Functions for secure analytical querying and confirmed multi-action workflows.',
          'Built read-only PostgreSQL views (`nexo_ai`), RPC functions, and Nexo CRM automation pipelines with strict multi-tenant row-level security.',
          'Developed React, TypeScript, and Tailwind CSS features inside the ErgoLab Tauri monorepo.',
        ],
        stack: ['React', 'TypeScript', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
      },
    ],
    education: [
      {
        degree: 'Computer Engineering',
        institution: 'Universidad Blas Pascal',
        period: 'EXPECTED 2027',
        details: 'Software architecture, system design, OOP, databases, and systems integration.',
        url: 'https://www.ubp.edu.ar/carreras/informatica/',
      },
      {
        degree: 'Industrial Engineering (Foundational)',
        institution: 'FCEFyN — National University of Córdoba',
        period: '2020 — 2022',
        details: 'Logic, calculus, linear algebra, physics, and analytical problem-solving.',
        url: 'https://fcefyn.unc.edu.ar/facultad/secretarias/academica/escuelas/ingenieria-industrial/carrera-ingenieria-industrial/',
      },
    ],
    skills: [
      {
        category: 'Backend & Data',
        items: ['C# / .NET', 'Node.js / NestJS', 'REST APIs', 'Entity Framework', 'PostgreSQL', 'SQL Server', 'SQLite'],
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5 / CSS3'],
      },
      {
        category: 'AI & Analytics',
        items: ['LLM Tool Calling', 'Agent Harnesses', 'Prompt Engineering', 'Polars', 'Meta Prophet', 'Scikit-learn'],
      },
      {
        category: 'Engineering & Cloud',
        items: ['System Design', 'Modular Monoliths', 'Azure (Storage, VMs)', 'Docker', 'Unit & Integration Tests', 'Git / GitHub Actions'],
      },
    ],
    footer: {
      note: 'Built with React, TypeScript, Vite & Tailwind CSS. Set in IBM Plex Sans & IBM Plex Mono.',
      emailCta: 'agusaghem@gmail.com',
    },
  },
  es: {
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      projects: 'Proyectos',
      skills: 'Habilidades',
      themeToLight: 'Cambiar a modo claro',
      themeToDark: 'Cambiar a modo oscuro',
    },
    hero: {
      name: 'Agustín María Aghem',
      headline: 'Backend, System Design & IA Aplicada',
      tagline:
        'Diseño sistemas modulares en .NET y TypeScript, arquitecturas de datos relacionales y flujos confiables de IA con tool-calling.',
      location: 'Córdoba, Argentina · Ingeniería Informática (2027)',
    },
    about: [
      'Soy estudiante avanzado de Ingeniería Informática en la Universidad Blas Pascal enfocado en diseño de sistemas, arquitectura backend y modelado de datos relacionales en .NET, TypeScript y PostgreSQL.',
      'Actualmente en Nexo Kinetics trabajo en el subsistema de agentes Nexo IA y automatizaciones de Nexo CRM dentro de ErgoLab—diseñando orquestación de LLMs respaldada por vistas SQL read-only, Row-Level Security y acciones confirmadas por el usuario.',
      'Por fuera de la industria, construyo sistemas full-stack modulares como Football Manager System (.NET + React) y herramientas de escritorio orientadas a datos como StockForecastingApp (Python + Polars + Prophet).',
    ],
    sections: {
      aboutTitle: 'Sobre mí',
      experienceTitle: 'Experiencia',
      educationTitle: 'Formación',
      projectsTitle: 'Proyectos Destacados',
      skillsTitle: 'Habilidades Técnicas',
      openCaseStudy: 'Ver caso de estudio',
      closeCaseStudy: 'Cerrar (Esc)',
      problemLabel: 'Contexto y Problema',
      featuresLabel: 'Funcionalidades Clave',
      architectureLabel: 'Decisiones de Arquitectura',
      mediaLabel: 'Pantallas y Flujos',
      mediaMockupNotice: 'Vista mockup — lista para reemplazar con capturas y videos reales.',
      liveDemoLabel: 'Demo en Vivo',
    },
    projects: [
      {
        id: 'nexo-ia-crm',
        title: 'Nexo IA & Nexo CRM (ErgoLab)',
        contextBadge: 'Nexo Kinetics',
        visibilityBadge: 'Repo Privado',
        summary:
          'Subsistema de agente con tool-calling y flujos de automatización CRM dentro de una plataforma de biomecánica y monitoreo deportivo.',
        problemContext:
          'Los entrenadores necesitaban respuestas rápidas sobre historiales de tests, asistencia y agenda sin exponer tablas crudas ni permitir que un LLM modifique datos sin control.',
        keyFeatures: [
          'Consultas en lenguaje natural sobre atletas, tests de salto, asimetrías bilaterales y reservas.',
          'Tarjetas visuales de análisis en línea (ranking, z-score, distribución) en la app de escritorio.',
          'Propuestas multi-acción (`propose_actions`) que requieren una única confirmación explícita antes de ejecutarse.',
          'Vistas de automatización y perfiles de prueba para el seguimiento comercial en Nexo CRM.',
        ],
        architectureHighlights: [
          'Aislamiento del LLM detrás de más de 14 vistas read-only en PostgreSQL (`nexo_ai`) dentro de transacciones de solo lectura con contexto `app.coach_id` y RLS.',
          'Guardrails SQL y esquemas estrictos (`run_sql`, `analysis`, `propose_actions`, `respond`) en Supabase Edge Functions para evitar escrituras silenciosas.',
          'Misma Edge Function compartida entre Desktop y Coach, habilitando herramientas visuales HTML/SVG solo en clientes compatibles.',
        ],
        stack: ['TypeScript', 'React', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
        media: [
          {
            id: 'nexo-screen-1',
            type: 'image',
            title: 'Asistente Nexo IA y Análisis de Saltos',
            caption: 'Espacio mockup: Panel de chat renderizando gráficos z-score / asimetrías.',
          },
          {
            id: 'nexo-video-1',
            type: 'video',
            title: 'Flujo Multi-Acción Confirmado',
            caption: 'Espacio mockup: Entrenador agendando sesiones y confirmando `propose_actions`.',
          },
          {
            id: 'nexo-screen-2',
            type: 'image',
            title: 'Nexo CRM y Perfiles de Prueba',
            caption: 'Espacio mockup: Vistas de automatización CRM y seguimiento.',
          },
        ],
      },
      {
        id: 'fms',
        title: 'Football Manager System (FMS)',
        contextBadge: 'Arquitectura Full-Stack',
        visibilityBadge: 'Repo Privado',
        summary:
          'Monolito modular en .NET junto a un frontend en React + TypeScript para la gestión de ligas, equipos, partidos y estadísticas.',
        problemContext:
          'Diseñado para aplicar límites limpios de dominio en .NET sin la complejidad prematura de microservicios, manteniendo contratos API y frontend sincronizados.',
        keyFeatures: [
          'Módulos de dominio dedicados para Identity, League, Match, Statistics y Team.',
          'Flujos con control de acceso por rol y endpoints REST documentados con OpenAPI.',
          'Tablas de posiciones, programación de partidos y gestión de planteles en React + TypeScript.',
          'Entorno contenerizado con Docker Compose y reverse proxy Caddy.',
        ],
        architectureHighlights: [
          'Arquitectura de Monolito Modular en .NET (`FMS.SharedKernel` + módulos aislados) para lograr encapsulación fuerte con despliegue simple.',
          'Respaldado por `FMS.UnitTests`, `FMS.IntegrationTests` y un contrato `openapi/v1.json` como única fuente de verdad.',
          'Frontend en React + Vite con Feature-Sliced Design, contratos TypeScript estrictos, TanStack Query y tests con Vitest + MSW.',
        ],
        stack: ['C#', '.NET', 'PostgreSQL / SQL', 'React', 'TypeScript', 'Vite', 'Vitest', 'Docker'],
        media: [
          {
            id: 'fms-screen-1',
            type: 'image',
            title: 'Panel de Liga y Posiciones',
            caption: 'Espacio mockup: Vista principal de tabla, fixture y navegación por rol.',
          },
          {
            id: 'fms-video-1',
            type: 'video',
            title: 'Carga de Partido y Estadísticas',
            caption: 'Espacio mockup: Flujo completo conectado a la API .NET.',
          },
        ],
      },
      {
        id: 'stock-forecasting',
        title: 'StockForecastingApp',
        contextBadge: 'Proyecto Final · UBP',
        visibilityBadge: 'Repo Privado',
        summary:
          'Aplicación de escritorio para pronóstico de demanda y reposición de stock conectando historial ERP con pipelines declarativos y modelos de IA.',
        problemContext:
          'Distribuidoras con miles de SKUs sufren quiebres de stock en picos estacionales y sobrestock en repuestos esporádicos al comprar con promedios simples.',
        keyFeatures: [
          'Pronósticos de 1 a 12 meses con bandas de confianza del 80% y gráficos vectoriales interactivos.',
          'Detección de faltantes ordenada por urgencia (Crítico, Alto, Preventivo) exportable a CSV.',
          'Panel Big Data con clasificación Syntetos-Boylan, curva ABC de Pareto y plan físico de Polars.',
          'Ingesta vía API REST de ERP más almacenamiento local en SQLite y Apache Parquet ZSTD.',
        ],
        architectureHighlights: [
          'Pipeline declarativo con Polars `LazyFrame` (`.pipe()`) para procesar miles de artículos y años de movimientos diarios sin bucles costosos.',
          'Selección automática de modelo según historial: Meta Prophet (>3 años estacionales), Ridge de Scikit-learn y Croston-SBA (demanda intermitente).',
          'Gráficos HiDPI personalizados en PySide6 (`QPainter`) con zoom/arrastre y compatibilidad binaria `.NET Ticks` para bases `.db3`.',
        ],
        stack: ['Python 3.12', 'Polars', 'Meta Prophet', 'Scikit-learn', 'PySide6 (Qt6)', 'SQLite', 'Parquet'],
        media: [
          {
            id: 'sf-screen-1',
            type: 'image',
            title: 'Predicción y Banda de Confianza 80%',
            caption: 'Espacio mockup: Gráfico QPainter histórico + proyección futura.',
          },
          {
            id: 'sf-video-1',
            type: 'video',
            title: 'Detección de Faltantes y Plan Polars',
            caption: 'Espacio mockup: Filtrado de SKUs críticos e inspección del LazyFrame.',
          },
        ],
      },
    ],
    experience: [
      {
        role: 'Desarrollador de Software — Full Stack & IA (Pasantía → Continuidad)',
        company: 'Nexo Kinetics',
        period: 'SEP 2026 — ACTUALIDAD',
        location: 'Córdoba, Argentina',
        bullets: [
          'Diseño e integración del subsistema de agentes Nexo IA sobre Supabase Edge Functions para consultas analíticas seguras y flujos multi-acción confirmados.',
          'Desarrollo de vistas read-only en PostgreSQL (`nexo_ai`), funciones RPC y automatizaciones en Nexo CRM con aislamiento multi-tenant (RLS).',
          'Implementación de funcionalidades en React, TypeScript y Tailwind CSS dentro del monorepo Tauri de ErgoLab.',
        ],
        stack: ['React', 'TypeScript', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
      },
    ],
    education: [
      {
        degree: 'Ingeniería Informática',
        institution: 'Universidad Blas Pascal',
        period: 'EGRESO PREVISTO 2027',
        details: 'Arquitectura de software, diseño de sistemas, POO, bases de datos e integración.',
        url: 'https://www.ubp.edu.ar/carreras/informatica/',
      },
      {
        degree: 'Ingeniería Industrial (Ciclo Básico)',
        institution: 'FCEFyN — Universidad Nacional de Córdoba',
        period: '2020 — 2022',
        details: 'Lógica, cálculo, álgebra lineal, física y pensamiento analítico.',
        url: 'https://fcefyn.unc.edu.ar/facultad/secretarias/academica/escuelas/ingenieria-industrial/carrera-ingenieria-industrial/',
      },
    ],
    skills: [
      {
        category: 'Backend & Datos',
        items: ['C# / .NET', 'Node.js / NestJS', 'APIs REST', 'Entity Framework', 'PostgreSQL', 'SQL Server', 'SQLite'],
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5 / CSS3'],
      },
      {
        category: 'IA & Analítica',
        items: ['LLM Tool Calling', 'Arneses de Agentes', 'Ingeniería de Prompts', 'Polars', 'Meta Prophet', 'Scikit-learn'],
      },
      {
        category: 'Ingeniería & Cloud',
        items: ['Diseño de Sistemas', 'Monolitos Modulares', 'Azure (Storage, VMs)', 'Docker', 'Tests Unitarios / Integración', 'Git / GitHub Actions'],
      },
    ],
    footer: {
      note: 'Desarrollado con React, TypeScript, Vite y Tailwind CSS. Tipografía IBM Plex Sans & IBM Plex Mono.',
      emailCta: 'agusaghem@gmail.com',
    },
  },
};
