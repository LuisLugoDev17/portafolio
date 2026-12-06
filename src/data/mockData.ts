import type {
  DeveloperProfile,
  FeaturedProject,
  ProjectPost,
  SkillItem,
} from '../types/portfolio';

/**
 * Datos centralizados del portafolio.
 * Edita este archivo para personalizar tu perfil de AI Engineer, proyectos, galerías y habilidades.
 */
export const DEVELOPER_PROFILE: DeveloperProfile = {
  nombre: 'Mateo Silva',
  usuario: '@mateosilva_ai',
  titular: 'AI Engineer & Senior Frontend Architect',
  ubicacion: 'Madrid, España · Remoto',
  disponibilidad: 'Disponible para proyectos de IA y producto',
  bioCorta:
    'Construyo sistemas con LLMs, pipelines RAG y agentes de IA conectados a interfaces web rápidas en React y TypeScript.',
  bioCompleta: [
    'Soy AI Engineer e ingeniero frontend con más de 6 años diseñando y llevando a producción productos digitales impulsados por Inteligencia Artificial Generativa. Mi enfoque une la arquitectura de modelos de lenguaje (LLMs, RAG, function calling y evaluación automatizada) con interfaces humanas claras y de baja latencia.',
    'Trabajo de extremo a extremo: desde el diseño de prompts estructurados, indexación semántica con bases vectoriales y orquestación de agentes en Python/TypeScript, hasta la experiencia en tiempo real con streaming de respuestas en React y Next.js.',
  ],
  avatarUrl: '/src/assets/images/dev_avatar_portrait_1796518027382.jpg',
  estadisticas: {
    proyectos: 28,
    estrellas: '1.4k',
    seguidores: '3.8k',
  },
  experiencia: [
    {
      id: 'exp-1',
      puesto: 'Senior AI Engineer & Frontend Lead',
      empresa: 'Ondas Studio AI',
      periodo: '2024 — Actualidad',
      ubicacion: 'Remoto',
      logros: [
        'Diseñé e implementé un sistema RAG híbrido (búsqueda vectorial + BM25) con pgvector y reranking semántico que redujo las alucinaciones en un 38%.',
        'Construí flujos de agentes con tool-calling y salidas JSON estructuradas, además de una batería de evaluación automática (Evals) integrada en CI/CD.',
        'Lideré la interfaz de streaming en React 19 y TypeScript para visualizar trazas de razonamiento y citas documentales en tiempo real.',
      ],
    },
    {
      id: 'exp-2',
      puesto: 'AI Product Engineer & UI Specialist',
      empresa: 'Norte Digital Labs',
      periodo: '2021 — 2024',
      ubicacion: 'Madrid',
      logros: [
        'Integré copilotos conversacionales basados en LLMs dentro de paneles analíticos usados por más de 80.000 usuarios mensuales.',
        'Optimicé costes y latencia de inferencia mediante caché semántica, enrutamiento de modelos según complejidad y streaming por SSE.',
      ],
    },
    {
      id: 'exp-3',
      puesto: 'Desarrollador Web Full-Stack',
      empresa: 'Estudio Brújula',
      periodo: '2019 — 2021',
      ubicacion: 'Valencia',
      logros: [
        'Desarrollo integral de aplicaciones web con React, Node.js, Python y APIs REST para startups tecnológicas.',
      ],
    },
  ],
  educacion: [
    {
      id: 'edu-1',
      titulo: 'Especialización en LLMs, RAG y Sistemas Agénticos',
      institucion: 'AI Engineering Institute',
      periodo: '2023 — 2024',
    },
    {
      id: 'edu-2',
      titulo: 'Grado en Ingeniería Informática',
      institucion: 'Universidad Politécnica de Madrid',
      periodo: '2015 — 2019',
    },
  ],
  stackCompleto: [
    'LLMs & Prompt Engineering',
    'Pipelines RAG & Embeddings',
    'Agentes de IA & Function Calling',
    'Evaluación de Modelos (Evals)',
    'Python & FastAPI',
    'PostgreSQL / pgvector',
    'React 19',
    'TypeScript',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'Streaming SSE / WebSockets',
  ],
  contacto: {
    github: 'https://github.com/mateosilva-dev',
    linkedin: 'https://linkedin.com/in/mateosilva-dev',
    email: 'mateo.silva@devsocial.es',
  },
};

export const PROJECT_POSTS: ProjectPost[] = [
  {
    id: 'post-soundstream',
    titulo: 'SoundStream Analytics — Clasificación Acústica con IA en Tiempo Real',
    fecha: 'Hace 2 días',
    categoria: 'IA & Audio Web',
    rol: 'AI Engineer & Frontend Lead',
    duracion: '4 meses',
    metricaDestacada: '480 estrellas',
    descripcion:
      'Plataforma de análisis acústico asistida por modelos de IA para productores y sellos independientes. Detecta pistas (voz, batería, bajo, sintes), calcula rangos LUFS y genera informes automáticos en streaming a 60 FPS.',
    resumenExtendido: [
      'SoundStream Analytics combina procesamiento de señal en el navegador (WebAudio + Canvas acelerado) con modelos de clasificación acústica y separación de stems en backend Python.',
      'Además de mostrar métricas técnicas en vivo, incorpora un asistente con LLM conectado al espectrograma que explica problemas de mezcla (enmascaramiento de frecuencias o exceso de compresión) con marcas de tiempo exactas.',
    ],
    caracteristicasClave: [
      'Clasificación automática de pistas e inferencia por segmentos en tiempo real',
      'Copiloto de mezcla mediante Prompt Engineering estructurado y contexto acústico',
      'Visualización de espectro RTA y curvas LUFS a 60 FPS sin bloquear el hilo principal',
      'Vista adaptada a móviles para revisión rápida de masters desde el estudio',
    ],
    imagenUrl: '/src/assets/images/project_soundstream_analytics_1796518028289.jpg',
    imagenAlt: 'Interfaz principal de SoundStream Analytics mostrando ondas de audio en verde sobre monitor de estudio',
    galeria: [
      {
        url: '/src/assets/images/project_soundstream_analytics_1796518028289.jpg',
        alt: 'Vista principal de telemetría acústica y curvas LUFS en SoundStream Analytics',
        caption: 'Panel principal de mezcla con medición LUFS, rango dinámico y balance de frecuencias.',
      },
      {
        url: '/src/assets/images/gallery_soundstream_spectrum_1796518975846.jpg',
        alt: 'Analizador de espectro en tiempo real y mapa de calor de clasificación por IA',
        caption: 'Analizador espectral RTA junto al mapa de calor de detección de instrumentos por IA.',
      },
      {
        url: '/src/assets/images/gallery_soundstream_mobile_1796518976008.jpg',
        alt: 'Versión móvil de SoundStream mostrando separación de pistas asistida por IA',
        caption: 'Revisión móvil con separación de stems (voz, batería, bajo e instrumentos).',
      },
    ],
    tecnologias: ['React', 'TypeScript', 'Python', 'IA', 'Tailwind'],
    likesIniciales: 128,
    demoUrl: 'https://soundstream-demo.example.com',
    repoUrl: 'https://github.com/mateosilva-dev/soundstream-analytics',
    comentariosIniciales: [
      {
        id: 'c-1',
        autor: 'Lucía Fernández',
        usuario: '@lucia_ux',
        rol: 'Product Designer',
        fecha: 'Hace 1 día',
        texto:
          'La legibilidad del mapa de calor de IA sobre el fondo oscuro está muy cuidada. Se entiende al instante qué pista entra en cada segundo.',
      },
      {
        id: 'c-2',
        autor: 'Carlos Mendoza',
        usuario: '@cmendoza_ai',
        rol: 'ML Engineer',
        fecha: 'Hace 18 h',
        texto:
          '¿El modelo de clasificación corre por chunks vía WebSocket o procesan el audio completo antes de graficar?',
      },
    ],
  },
  {
    id: 'post-pulse-ui',
    titulo: 'Pulse UI — Sistema de Diseño Dark Mode con Auditoría WCAG',
    fecha: 'Hace 1 semana',
    categoria: 'Design System & Tooling',
    rol: 'UI Architect',
    duracion: '3 meses',
    metricaDestacada: '620 estrellas',
    descripcion:
      'Colección de componentes accesibles y tokens semánticos optimizados para interfaces de IA y analítica en modo oscuro. Incluye inspector de contraste WCAG AA/AAA y documentación viva con ejemplos copiables.',
    resumenExtendido: [
      'Pulse UI nació para estandarizar interfaces de aplicaciones generativas (paneles de chat, visores de citas RAG, drawes de inspección) evitando el agotamiento visual en sesiones prolongadas.',
      'Integra un inspector automatizado de tokens de color que valida en tiempo de compilación que cada pareja fondo/texto cumpla con los ratios WCAG AA y AAA antes de publicarse.',
    ],
    caracteristicasClave: [
      'Más de 45 primitivos accesibles con navegación completa por teclado',
      'Inspector visual de tokens y verificación automática de contraste WCAG AA/AAA',
      'Patrones listos para streaming de texto, bloques de código y estados de carga de IA',
      'Documentación interactiva con vista previa en vivo y exportación directa a Tailwind v4',
    ],
    imagenUrl: '/src/assets/images/project_pulse_design_system_1796518029200.jpg',
    imagenAlt: 'Pantalla ultrapanorámica mostrando la biblioteca de componentes dark mode de Pulse UI',
    galeria: [
      {
        url: '/src/assets/images/project_pulse_design_system_1796518029200.jpg',
        alt: 'Catálogo completo de componentes de Pulse UI en pantalla panorámica',
        caption: 'Matriz de componentes base: tarjetas, botones, controles de formulario y deslizadores.',
      },
      {
        url: '/src/assets/images/gallery_pulse_tokens_1796518977774.jpg',
        alt: 'Inspector de tokens de diseño y tabla de verificación de contraste WCAG',
        caption: 'Inspector de tokens con auditoría automática de contraste AA y AAA.',
      },
      {
        url: '/src/assets/images/gallery_pulse_docs_1796518976989.jpg',
        alt: 'Documentación interactiva de componentes con código fuente en vivo',
        caption: 'Portal de documentación interactiva con vista previa en tiempo real y snippets TSX.',
      },
    ],
    tecnologias: ['React', 'Tailwind', 'Next.js', 'TypeScript'],
    likesIniciales: 214,
    demoUrl: 'https://pulse-ui.example.com',
    repoUrl: 'https://github.com/mateosilva-dev/pulse-ui',
    comentariosIniciales: [
      {
        id: 'c-3',
        autor: 'Elena Navarro',
        usuario: '@elena_dev',
        rol: 'Frontend Architect',
        fecha: 'Hace 5 días',
        texto:
          'Adoptamos el inspector de contraste y los tokens de superficie en nuestro copiloto interno y la mejora visual fue inmediata.',
      },
    ],
  },
  {
    id: 'post-flowboard',
    titulo: 'FlowBoard — Gestión de Sprints con Triaje Inteligente por IA',
    fecha: 'Hace 3 semanas',
    categoria: 'Agentes de IA & SaaS',
    rol: 'AI Engineer & Full-Stack',
    duracion: '5 meses',
    metricaDestacada: '340 estrellas',
    descripcion:
      'Espacio de trabajo ágil para equipos de ingeniería que incorpora un agente de triaje basado en RAG. Clasifica incidencias entrantes, sugiere prioridad usando historial del repositorio y resume cuellos de botella del sprint.',
    resumenExtendido: [
      'FlowBoard conecta el tablero Kanban con un pipeline RAG indexado sobre incidencias pasadas, post-mortems y documentación técnica del equipo en pgvector.',
      'Cuando entra un nuevo reporte, un agente evalúa severidad, detecta duplicados semánticos y propone al responsable más adecuado junto con un resumen accionable con nivel de confianza explícito.',
    ],
    caracteristicasClave: [
      'Agente de triaje automático con RAG sobre histórico de incidencias y documentación',
      'Detección semántica de tickets duplicados mediante embeddings',
      'Métricas de velocidad de equipo, burndown del sprint y tiempo de ciclo en tiempo real',
      'Atajos de teclado estilo paleta de comandos y actualizaciones optimistas',
    ],
    imagenUrl: '/src/assets/images/project_flowboard_collab_1796518029177.jpg',
    imagenAlt: 'Portátil sobre escritorio oscuro mostrando el tablero kanban colaborativo FlowBoard',
    galeria: [
      {
        url: '/src/assets/images/project_flowboard_collab_1796518029177.jpg',
        alt: 'Tablero kanban principal de FlowBoard para gestión de sprints',
        caption: 'Vista principal del sprint activo con columnas de estado y seguimiento de tareas.',
      },
      {
        url: '/src/assets/images/gallery_flowboard_ai_triage_1796518978467.jpg',
        alt: 'Panel lateral de triaje automático por IA sugiriendo prioridad y resumen',
        caption: 'Asistente de triaje por IA analizando prioridad, resumen técnico y asignación.',
      },
      {
        url: '/src/assets/images/gallery_flowboard_metrics_1796518977749.jpg',
        alt: 'Panel de analítica de velocidad del equipo y tiempo de ciclo',
        caption: 'Analítica de ingeniería: velocidad histórica, burndown y cycle-time del equipo.',
      },
    ],
    tecnologias: ['TypeScript', 'Next.js', 'Node.js', 'IA', 'RAG'],
    likesIniciales: 96,
    demoUrl: 'https://flowboard-app.example.com',
    repoUrl: 'https://github.com/mateosilva-dev/flowboard',
    comentariosIniciales: [
      {
        id: 'c-4',
        autor: 'Javier Ortega',
        usuario: '@jortega',
        rol: 'Engineering Manager',
        fecha: 'Hace 2 semanas',
        texto:
          'El cajón de triaje con IA nos ahorra fácilmente media hora diaria clasificando bugs repetidos.',
      },
    ],
  },
];

export const SKILLS_LIST: SkillItem[] = [
  { nombre: 'LLMs, Prompting & Agentes', nivel: 'Nivel alto', experiencia: '3 años' },
  { nombre: 'Pipelines RAG & Vector DBs', nivel: 'Nivel alto', experiencia: '3 años' },
  { nombre: 'React, Next.js & TypeScript', nivel: 'Nivel alto', experiencia: '6 años' },
  { nombre: 'Python, FastAPI & Evals', nivel: 'Nivel medio', experiencia: '3 años' },
  { nombre: 'Fine-Tuning & vLLM Local', nivel: 'Nivel medio', experiencia: '2 años' },
  { nombre: 'MLOps & Observabilidad IA', nivel: 'Nivel bajo', experiencia: '1 año' },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'feat-1',
    postId: 'post-pulse-ui',
    titulo: 'Pulse UI Design System',
    subtitulo: 'Design System · WCAG AA',
    estrellas: '620',
  },
  {
    id: 'feat-2',
    postId: 'post-soundstream',
    titulo: 'SoundStream Analytics',
    subtitulo: 'IA Acústica · 60 FPS',
    estrellas: '480',
  },
  {
    id: 'feat-3',
    postId: 'post-flowboard',
    titulo: 'FlowBoard AI Triage',
    subtitulo: 'Agentes RAG · SaaS',
    estrellas: '340',
  },
];
