import type { PageId, Pair } from '../lib/i18n';

export const NAME = 'Facundo Ompre';
export const LINKEDIN = 'https://www.linkedin.com/in/facundo-ompre/';
export const GITHUB = 'https://github.com/facuO';

export const NAV: [PageId, Pair][] = [
  ['home', ['Home', 'Inicio']],
  ['career', ['Career', 'Carrera']],
  ['projects', ['Projects', 'Proyectos']],
  ['labs', ['Labs', 'Labs']],
  ['journal', ['Journal', 'Diario']],
  ['contact', ['Contact', 'Contacto']],
];

/** Título y descripción de cada página, para buscadores, redes y llms.txt. */
export const META: Record<PageId, { title: Pair; description: Pair }> = {
  home: {
    title: ['Facundo Ompre: AI in production', 'Facundo Ompre: IA en producción'],
    description: [
      'I lead generative AI and machine learning projects for enterprise clients, and I build my own AI products. Electronics engineer in Córdoba, Argentina.',
      'Lidero proyectos de IA generativa y machine learning para grandes empresas, y construyo mis propios productos con IA. Ingeniero electrónico en Córdoba, Argentina.',
    ],
  },
  career: {
    title: ['Career', 'Carrera'],
    description: [
      'From AI delivery at Marvik back to Globant, MercadoLibre, my own engineering company and industrial electronics.',
      'De la IA en Marvik hacia atrás: Globant, MercadoLibre, mi propia empresa de ingeniería y la electrónica industrial.',
    ],
  },
  projects: {
    title: ['Projects', 'Proyectos'],
    description: [
      'What I build on my own: ERPyme, ChatERP and Alfarero.',
      'Lo que construyo por mi cuenta: ERPyme, ChatERP y Alfarero.',
    ],
  },
  chaterp: {
    title: ['ChatERP', 'ChatERP'],
    description: [
      "A management team of AI agents in an SME owner's WhatsApp, designed with its brakes first.",
      'Un equipo de gerencia con agentes de IA en el WhatsApp del dueño de una pyme, diseñado con los frenos primero.',
    ],
  },
  labs: {
    title: ['Labs', 'Labs'],
    description: [
      'Experiments with software and hardware. Each one starts with a question.',
      'Experimentos con software y hardware. Cada uno empieza por una pregunta.',
    ],
  },
  journal: {
    title: ['Journal', 'Diario'],
    description: [
      'One year, 52 Sundays: what I built each week of 2027, the number it gave and what failed.',
      'Un año, 52 domingos: lo que armé cada semana de 2027, qué número dio y qué falló.',
    ],
  },
  contact: {
    title: ['Contact', 'Contacto'],
    description: [
      'Write to me about a role, a project, a talk or an idea.',
      'Escribime por un rol, un proyecto, una charla o una idea.',
    ],
  },
};
