import type { Lang, Pair } from '../lib/i18n';

/** Temas del trimestre en curso, uno por domingo desde START. */
export const TOPICS: Pair[] = [
  ['The question of the year and where we stand today', 'La pregunta del año y la foto de hoy'],
  ['What is worth handing to an agent, and what is not', 'Qué vale la pena pasarle a un agente y qué no'],
  ['Migrating the ERP: what broke', 'Migrar el ERP: lo que se rompió'],
  ["The month's result, closed by an agent", 'El resultado del mes, cerrado por un agente'],
  ['January in numbers: hours saved and errors', 'Enero en números: horas ahorradas y errores'],
  ['Cash dashboard and forecast', 'Tablero y proyección de caja'],
  [
    'Sales from Mercado Libre and the store, coming in on their own',
    'Las ventas de Mercado Libre y la tienda, entrando solas',
  ],
  ['A machine monitor with an ESP32', 'Un monitor de máquina con un ESP32'],
  ['Real machine hours versus what we believed', 'Horas reales de máquina contra las que creíamos'],
  ["I tested the quarter's new tech against my evals", 'Probé lo nuevo del trimestre contra mis pruebas'],
  [
    'The weekly production plan, made by an agent',
    'El plan de producción de la semana, armado por un agente',
  ],
  [
    'Costs and prices: where the agent is right and where it is not',
    'Costos y precios: dónde el agente acierta y dónde no',
  ],
  [
    'Three months on video: what got automated and what failed',
    'Tres meses en video: qué se automatizó y qué falló',
  ],
];

/** Posiciones de los domingos que tienen hardware. */
export const HARDWARE = [7, 8];

const START = Date.UTC(2027, 0, 3);

export const sundayLabel = (n: number, lang: Lang) =>
  new Date(START + n * 7 * 86_400_000).toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
