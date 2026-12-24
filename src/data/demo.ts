import type { Pair } from '../lib/i18n';

/**
 * Simulación de ChatERP con una empresa ficticia. En cada fila: nombre del agente,
 * lo que decidió solo (null si siempre pide permiso), lo que propone,
 * lo que dice al deshacer y lo que dice al aprobar.
 */
export const AGENTS: [
  name: Pair,
  decided: Pair | null,
  proposed: Pair,
  undone: Pair | null,
  approved: Pair,
][] = [
  [
    ['Production', 'Producción'],
    [
      "Changed today's order: a material is out until 3 pm.",
      'Cambié el orden de hoy: falta un insumo hasta las 15.',
    ],
    [
      "A material is out until 3 pm. Change today's order?",
      'Falta un insumo hasta las 15. ¿Cambio el orden de hoy?',
    ],
    ["Back to this morning's order.", 'Volví al orden de esta mañana.'],
    ["Changed today's order.", 'Cambié el orden de hoy.'],
  ],
  [
    ['Cash', 'Caja'],
    ["Set aside this month's VAT in the cash forecast.", 'Reservé el IVA del mes en la caja proyectada.'],
    ["Set aside this month's VAT in the forecast?", '¿Reservo el IVA del mes en la caja proyectada?'],
    ['Removed the VAT reserve.', 'Saqué la reserva del IVA.'],
    ['VAT set aside.', 'IVA del mes reservado.'],
  ],
  [
    ['Purchasing', 'Compras'],
    [
      'Moved a draft purchase to Monday to protect cash.',
      'Pasé al lunes una compra en borrador para cuidar la caja.',
    ],
    ['Move a draft purchase to Monday?', '¿Paso al lunes una compra en borrador?'],
    ['The purchase is back on its date.', 'La compra volvió a su fecha.'],
    ['The purchase moved to Monday.', 'La compra pasó al lunes.'],
  ],
  [
    ['Payments', 'Pagos'],
    null,
    [
      "This week's payments are ready. Nothing goes out without your yes.",
      'Armé los pagos de la semana. Sin tu sí no sale nada.',
    ],
    null,
    ['Approved. You still sign them at the bank.', 'Aprobado. Falta que los firmes en el banco.'],
  ],
];
