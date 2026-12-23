import type { Locale } from '../context/LocaleContext';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  contextBadge: string;
  visibilityBadge: string;
  summary: string;
  architectureHighlights: string[];
  stack: string[];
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
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioContent {
  nav: {
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    themeToLight: string;
    themeToDark: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    headline: string;
    description: string;
    ctaPrimary: string;
    ctaContact: string;
  };
  sections: {
    projectsTitle: string;
    projectsSubtitle: string;
    showArchitecture: string;
    hideArchitecture: string;
    experienceTitle: string;
    educationTitle: string;
    skillsTitle: string;
    skillsSubtitle: string;
  };
  projects: ProjectCaseStudy[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  footer: {
    title: string;
    subtitle: string;
    emailCta: string;
    rights: string;
  };
}

export const portfolioContent: Record<Locale, PortfolioContent> = {
  en: {
    nav: {
      projects: 'Case Studies',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
    },
    hero: {
      eyebrow: 'Córdoba, Argentina · Computer Engineering (2027)',
      name: 'Agustín María Aghem',
      headline: 'Backend & Full-Stack Engineer building .NET, TypeScript & Applied AI Systems.',
      description:
        'Final-year Computer Engineering student focused on clean backend architecture, relational data design, and reliable tool-calling AI subsystems with deterministic guardrails.',
      ctaPrimary: 'Explore Case Studies',
      ctaContact: 'Get in Touch',
    },
    sections: {
      projectsTitle: 'Selected Engineering Case Studies',
      projectsSubtitle:
        'Architecture breakdowns of real systems I built across industry, personal engineering, and academic work.',
      showArchitecture: 'View architecture & decisions',
      hideArchitecture: 'Hide architecture details',
      experienceTitle: 'Experience',
      educationTitle: 'Education',
      skillsTitle: 'Technical Skills',
      skillsSubtitle: 'Core languages, frameworks, data stores, and AI engineering practices.',
    },
    projects: [
      {
        id: 'nexo-ia-crm',
        title: 'Nexo IA & Nexo CRM (ErgoLab)',
        contextBadge: 'Industry · Nexo Kinetics',
        visibilityBadge: 'Private Repo',
        summary:
          'Tool-calling AI assistant subsystem and CRM automation workflows inside a sports biomechanics and athlete-monitoring platform.',
        architectureHighlights: [
          'Built the nexo-ia conversational subsystem on Supabase Edge Functions with structured tool-calling (`run_sql`, `analysis`, `propose_actions`, `respond`).',
          'Implemented 14+ read-only PostgreSQL views (`nexo_ai` schema) enforcing strict tenant isolation via `app.coach_id` session context and Row-Level Security.',
          'Added SQL guard checks and single-confirmation multi-action executors so write operations never run silently without user approval.',
          'Contributed to Nexo CRM automations, trial profile views, and React + TypeScript + Tailwind UI inside a Tauri monorepo.',
        ],
        stack: ['TypeScript', 'React', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
      },
      {
        id: 'fms',
        title: 'Football Manager System (FMS)',
        contextBadge: 'Full-Stack Architecture',
        visibilityBadge: 'Private Repo',
        summary:
          'Modular monolith backend in .NET paired with a React + TypeScript frontend for managing football leagues, teams, matches, and player statistics.',
        architectureHighlights: [
          'Structured the .NET solution into isolated domain modules (Identity, League, Match, Statistics, Team) with a SharedKernel and OpenAPI contract.',
          'Implemented unit and integration test suites (`FMS.UnitTests`, `FMS.IntegrationTests`) alongside Docker Compose and Caddy reverse-proxy configs.',
          'Built a feature-sliced React + TypeScript + Vite frontend with strict contract typing, TanStack Query patterns, and Vitest + MSW test coverage.',
        ],
        stack: ['C#', '.NET', 'PostgreSQL / SQL', 'React', 'TypeScript', 'Vite', 'Vitest', 'Docker'],
      },
      {
        id: 'stock-forecasting',
        title: 'StockForecastingApp',
        contextBadge: 'Academic Capstone · UBP 2026',
        visibilityBadge: 'Private Repo',
        summary:
          'Desktop demand-forecasting and inventory replenishment system connecting ERP sales history to declarative data pipelines and time-series models.',
        architectureHighlights: [
          'Designed a declarative Polars (`LazyFrame`) pipeline for high-throughput aggregation, Syntetos-Boylan demand classification, and ABC Pareto analysis.',
          'Integrated three forecasting strategies matched to product history: Meta Prophet (long seasonal series), Scikit-learn Ridge regression, and Croston-SBA (intermittent demand).',
          'Built a native PySide6 (Qt6) UI with custom `QPainter` interactive charts, SQLite + Apache Parquet ZSTD storage, and paginated REST ERP ingestion.',
        ],
        stack: ['Python 3.12', 'Polars', 'Meta Prophet', 'Scikit-learn', 'PySide6 (Qt6)', 'SQLite', 'Parquet'],
      },
    ],
    experience: [
      {
        role: 'Software Developer — Full Stack & AI (Internship → Ongoing)',
        company: 'Nexo Kinetics',
        period: 'Sep 2026 – Present',
        location: 'Córdoba, Argentina (Hybrid)',
        bullets: [
          'Architected and integrated the Nexo IA tool-calling agent subsystem on Supabase Edge Functions for secure analytical querying and confirmed multi-action workflows.',
          'Built read-only PostgreSQL views (`nexo_ai`), RPC functions, and CRM automation pipelines with strict multi-tenant row-level security.',
          'Developed React, TypeScript, and Tailwind CSS features inside the ErgoLab Tauri monorepo, including interactive jump-test and asymmetry diagnostics.',
        ],
        stack: ['React', 'TypeScript', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
      },
    ],
    education: [
      {
        degree: 'Computer Engineering (Ingeniería Informática)',
        institution: 'Universidad Blas Pascal — Córdoba, Argentina',
        period: 'Final Year · Expected 2027',
        details: 'GPA: 3.67 / 4.0 · Focus on OOP, software architecture, databases, and systems integration.',
      },
      {
        degree: 'Industrial Engineering (Foundational Studies)',
        institution: 'FCEFyN — National University of Córdoba (UNC)',
        period: '2020 – 2022',
        details: 'Analytical foundation in logic, calculus, linear algebra, physics, and chemistry.',
      },
    ],
    skills: [
      {
        category: 'Backend & Databases',
        items: ['C# / .NET', 'Node.js / NestJS', 'REST APIs', 'Entity Framework', 'PostgreSQL', 'SQL Server', 'SQLite'],
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5 / CSS3'],
      },
      {
        category: 'AI & Data Systems',
        items: ['LLM Tool Calling', 'Multi-Agent Harnesses', 'Prompt Engineering', 'Polars', 'Meta Prophet', 'Scikit-learn'],
      },
      {
        category: 'Architecture & Tooling',
        items: ['Clean Architecture', 'Modular Monoliths', 'Unit & Integration Testing', 'Docker', 'Git / GitHub Actions'],
      },
    ],
    footer: {
      title: "Let's connect",
      subtitle: 'Open to Junior Backend (.NET / TypeScript), Full-Stack, and Applied AI Engineering opportunities.',
      emailCta: 'agusaghem@gmail.com',
      rights: 'Built with React, TypeScript, Vite & Tailwind CSS.',
    },
  },
  es: {
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Habilidades',
      contact: 'Contacto',
      themeToLight: 'Cambiar a modo claro',
      themeToDark: 'Cambiar a modo oscuro',
    },
    hero: {
      eyebrow: 'Córdoba, Argentina · Ingeniería Informática (2027)',
      name: 'Agustín María Aghem',
      headline: 'Desarrollador Backend & Full-Stack en .NET, TypeScript y Sistemas de IA Aplicada.',
      description:
        'Estudiante avanzado de Ingeniería Informática enfocado en arquitectura limpia, diseño de bases de datos relacionales y subsistemas de IA con tool-calling y guardrails determinísticos.',
      ctaPrimary: 'Ver Casos de Estudio',
      ctaContact: 'Contactar',
    },
    sections: {
      projectsTitle: 'Casos de Estudio Técnicos',
      projectsSubtitle:
        'Desglose de arquitectura de sistemas reales desarrollados en industria, proyectos propios y trabajo académico.',
      showArchitecture: 'Ver arquitectura y decisiones',
      hideArchitecture: 'Ocultar detalles de arquitectura',
      experienceTitle: 'Experiencia',
      educationTitle: 'Formación Académica',
      skillsTitle: 'Habilidades Técnicas',
      skillsSubtitle: 'Lenguajes, frameworks, bases de datos y prácticas de ingeniería de IA.',
    },
    projects: [
      {
        id: 'nexo-ia-crm',
        title: 'Nexo IA & Nexo CRM (ErgoLab)',
        contextBadge: 'Industria · Nexo Kinetics',
        visibilityBadge: 'Repo Privado',
        summary:
          'Subsistema de agente con tool-calling y flujos de automatización CRM dentro de una plataforma de biomecánica y monitoreo deportivo.',
        architectureHighlights: [
          'Diseño e implementación del subsistema conversacional nexo-ia sobre Supabase Edge Functions con tool-calling estructurado (`run_sql`, `analysis`, `propose_actions`, `respond`).',
          'Creación de más de 14 vistas read-only en PostgreSQL (esquema `nexo_ai`) con aislamiento estricto por inquilino mediante `app.coach_id` y Row-Level Security.',
          'Validación SQL y ejecutores multi-acción con confirmación única para evitar escrituras silenciosas sin aprobación del usuario.',
          'Desarrollo de automatizaciones en Nexo CRM, vistas de perfiles de prueba y componentes React + TypeScript + Tailwind en monorepo Tauri.',
        ],
        stack: ['TypeScript', 'React', 'Tauri', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM Tool Calling'],
      },
      {
        id: 'fms',
        title: 'Football Manager System (FMS)',
        contextBadge: 'Arquitectura Full-Stack',
        visibilityBadge: 'Repo Privado',
        summary:
          'Monolito modular en .NET junto a un frontend en React + TypeScript para la gestión de ligas, equipos, partidos y estadísticas.',
        architectureHighlights: [
          'Estructuración de la solución .NET en módulos de dominio aislados (Identity, League, Match, Statistics, Team) con SharedKernel y contrato OpenAPI.',
          'Implementación de suites de pruebas unitarias y de integración (`FMS.UnitTests`, `FMS.IntegrationTests`) junto a Docker Compose y Caddy.',
          'Frontend en React + TypeScript + Vite con tipado estricto de contratos, patrones de TanStack Query y tests con Vitest + MSW.',
        ],
        stack: ['C#', '.NET', 'PostgreSQL / SQL', 'React', 'TypeScript', 'Vite', 'Vitest', 'Docker'],
      },
      {
        id: 'stock-forecasting',
        title: 'StockForecastingApp',
        contextBadge: 'Proyecto Final · UBP 2026',
        visibilityBadge: 'Repo Privado',
        summary:
          'Aplicación de escritorio para pronóstico de demanda y reposición de stock conectando historial ERP con pipelines declarativos y modelos de IA.',
        architectureHighlights: [
          'Pipeline declarativo con Polars (`LazyFrame`) para agregaciones de alto rendimiento, clasificación Syntetos-Boylan y análisis ABC de Pareto.',
          'Selección automática entre tres modelos según historial: Meta Prophet (series largas), regresión Ridge con Scikit-learn y Croston-SBA (demanda intermitente).',
          'Interfaz nativa en PySide6 (Qt6) con gráficos vectoriales `QPainter`, almacenamiento SQLite + Parquet ZSTD e ingesta paginada vía API REST.',
        ],
        stack: ['Python 3.12', 'Polars', 'Meta Prophet', 'Scikit-learn', 'PySide6 (Qt6)', 'SQLite', 'Parquet'],
      },
    ],
    experience: [
      {
        role: 'Desarrollador de Software — Full Stack & IA (Pasantía → Continuidad)',
        company: 'Nexo Kinetics',
        period: 'Sep 2026 – Actualidad',
        location: 'Córdoba, Argentina (Híbrido)',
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
        institution: 'Universidad Blas Pascal — Córdoba, Argentina',
        period: 'Último año · Egreso previsto: 2027',
        details: 'GPA: 3.67 / 4.0 · Enfoque en POO, arquitectura de software, bases de datos e integración de sistemas.',
      },
      {
        degree: 'Ingeniería Industrial (Ciclo Básico)',
        institution: 'FCEFyN — Universidad Nacional de Córdoba (UNC)',
        period: '2020 – 2022',
        details: 'Base analítica en lógica, cálculo, álgebra lineal, física y química.',
      },
    ],
    skills: [
      {
        category: 'Backend & Bases de Datos',
        items: ['C# / .NET', 'Node.js / NestJS', 'APIs REST', 'Entity Framework', 'PostgreSQL', 'SQL Server', 'SQLite'],
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5 / CSS3'],
      },
      {
        category: 'IA & Sistemas de Datos',
        items: ['LLM Tool Calling', 'Arneses Multi-Agente', 'Ingeniería de Prompts', 'Polars', 'Meta Prophet', 'Scikit-learn'],
      },
      {
        category: 'Arquitectura & Herramientas',
        items: ['Arquitectura Limpia', 'Monolitos Modulares', 'Tests Unitarios / Integración', 'Docker', 'Git / GitHub Actions'],
      },
    ],
    footer: {
      title: 'Conectemos',
      subtitle: 'Disponible para oportunidades Junior en Backend (.NET / TypeScript), Full-Stack e Ingeniería de IA Aplicada.',
      emailCta: 'agusaghem@gmail.com',
      rights: 'Desarrollado con React, TypeScript, Vite y Tailwind CSS.',
    },
  },
};
