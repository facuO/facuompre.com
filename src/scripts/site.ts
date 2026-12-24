import { AGENTS } from '../data/demo';
import { SUBJECTS } from '../data/contact';
import type { Pair } from '../lib/i18n';

const es = document.documentElement.lang.startsWith('es');
const t = (...[en, esp]: Pair) => (es ? esp : en);
const $ = (id: string) => document.getElementById(id);
const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const buttonOf = (event: Event) => (event.target as Element).closest<HTMLButtonElement>('button');
const press = (el: HTMLElement, on: boolean) => el.setAttribute('aria-pressed', String(on));

async function copy(button: HTMLElement, text: string) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = t('Copied', 'Copiado');
  } catch {
    button.textContent = t("Couldn't copy", 'No se pudo copiar');
  }
  setTimeout(() => (button.textContent = label), 1800);
}

/** Persona / Agente: muestra el archivo .md de la página, el mismo que lee un agente. */
function agentView() {
  const view = $('ag')!;
  const text = $('md')!;
  const remember = (on: boolean) => {
    try {
      sessionStorage.setItem('agent', on ? '1' : '');
    } catch {}
  };
  const show = async (on: boolean) => {
    remember(on);
    $('content')!.hidden = on;
    view.hidden = !on;
    press($('vp')!, !on);
    press($('va')!, on);
    if (!on || text.textContent) return;
    try {
      const response = await fetch(view.dataset.src!);
      if (!response.ok) throw new Error(String(response.status));
      text.textContent = await response.text();
    } catch {
      text.textContent = t('The text version could not be loaded.', 'No se pudo cargar la versión en texto.');
    }
  };
  $('vp')!.addEventListener('click', () => show(false));
  $('va')!.addEventListener('click', () => show(true));
  $('cp')!.addEventListener('click', () => copy($('cp')!, text.textContent ?? ''));
  try {
    if (sessionStorage.getItem('agent')) show(true);
  } catch {}
}

/** Tablero de la portada: cada módulo abre una etapa. */
function careerRack() {
  $('rail')?.addEventListener('click', (event) => {
    const button = buttonOf(event);
    if (!button) return;
    all('#rail button').forEach((b) => press(b, b === button));
    all('[data-s]').forEach((stage) => (stage.hidden = stage.dataset.s !== button.dataset.i));
  });
}

/** Simulación de ChatERP: frenar, deshacer y aprobar. */
function agentsDemo() {
  const feed = $('feed');
  const stop = $('stop');
  if (!feed || !stop) return;
  let stopped = false;
  let done: Record<number, 'undone' | 'approved'> = {};

  const draw = () => {
    feed.innerHTML = AGENTS.map(([name, decided, proposed, undone, approved], i) => {
      const asks = stopped || !decided;
      const state = done[i];
      const action = asks ? t('Yes', 'Sí') : t('Undo', 'Deshacé');
      const status =
        state === 'undone'
          ? t('Undone', 'Deshecho')
          : state === 'approved'
            ? t('Approved', 'Con tu OK')
            : asks
              ? t('Needs your OK', 'Pide tu OK')
              : t('Decides', 'Decide');
      const line =
        state === 'undone' ? undone! : state === 'approved' ? approved : asks ? proposed : decided!;
      const button = state
        ? ''
        : `<button data-i="${i}" data-to="${asks ? 'approved' : 'undone'}" aria-label="${action}: ${t(...name)}">${action}</button>`;
      return `<li class="${state ? 'ok' : asks ? 'ask' : ''}"><b>${t(...name)}<i>${status}</i></b><div class="do"><span>${t(...line)}</span>${button}</div></li>`;
    }).join('');
    const label = stopped ? t('Resume', 'Seguí') : t('Stop all', 'Pará todo');
    press(stop, stopped);
    stop.setAttribute('aria-label', label);
    $('lab')!.textContent = label;
  };

  stop.addEventListener('click', () => {
    stopped = !stopped;
    done = {};
    draw();
  });
  feed.addEventListener('click', (event) => {
    const button = buttonOf(event);
    if (!button) return;
    done[Number(button.dataset.i)] = button.dataset.to as 'undone' | 'approved';
    draw();
    stop.focus({ preventScroll: true });
  });
  draw();
}

/** Diario: recorrer los domingos del trimestre. */
function journalPicker() {
  const bars = all('#tk button');
  if (!bars.length) return;
  const previous = $('pv') as HTMLButtonElement;
  const next = $('nx') as HTMLButtonElement;
  let current = 0;
  const show = (n: number) => {
    current = n;
    const bar = bars[n];
    const hardware = bar.classList.contains('h') ? t(', with hardware', ', con hardware') : '';
    $('sd')!.textContent = t('Sunday, ', 'Domingo ') + bar.dataset.date + hardware;
    $('stt')!.textContent = bar.dataset.topic!;
    previous.disabled = n === 0;
    next.disabled = n === bars.length - 1;
    bars.forEach((b, i) => press(b, i === n));
  };
  bars.forEach((bar, n) => bar.addEventListener('click', () => show(n)));
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  show(0);
}

/** Contacto: arma un mensaje con los temas elegidos. */
function messageBuilder() {
  const chips = $('ch');
  const message = $('ms');
  if (!chips || !message) return;
  const chosen = new Set([0]);
  const draw = () => {
    const topics = SUBJECTS.filter((_, i) => chosen.has(i))
      .map((x) => t(...x))
      .map((x) => x[0].toLowerCase() + x.slice(1));
    const list =
      topics.length > 1 ? topics.slice(0, -1).join(', ') + t(' and ', ' y ') + topics.at(-1) : topics[0];
    message.textContent = list
      ? t(
          `Hi Facu, I found your site and I'd like to talk about ${list}. Do you have 30 minutes?`,
          `Hola Facu, vi tu web y me gustaría hablar sobre ${list}. ¿Tenés 30 minutos?`,
        )
      : t(
          "Hi Facu, I found your site and I'd like to talk. Do you have 30 minutes?",
          'Hola Facu, vi tu web y me gustaría hablar. ¿Tenés 30 minutos?',
        );
    chips.querySelectorAll('button').forEach((b, i) => press(b, chosen.has(i)));
  };
  chips.addEventListener('click', (event) => {
    const button = buttonOf(event);
    if (!button) return;
    const i = Number(button.dataset.i);
    if (!chosen.delete(i)) chosen.add(i);
    draw();
  });
  $('mc')!.addEventListener('click', () => copy($('mc')!, message.textContent ?? ''));
  draw();
}

agentView();
careerRack();
agentsDemo();
journalPicker();
messageBuilder();
