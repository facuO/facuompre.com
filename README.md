# facuompre.com

Web personal de Facundo Ompre. Sitio estático hecho con [Astro](https://astro.build), en inglés (`/`) y español (`/es/`).

## Trabajar en el sitio

Hace falta Node 22.

```sh
npm install
npm run dev      # abre el sitio en http://localhost:4321
npm run check    # tipos
npm run build    # compila en dist/
npm test         # revisa enlaces, idiomas y versiones en texto de dist/
npm run format   # ordena el código
```

## Dónde está cada cosa

- `src/views/`: el contenido de cada página. Cada texto va en los dos idiomas, uno al lado del otro: `t('English', 'Español')`.
- `src/content/journal/`: las entradas del diario. Cada una es una carpeta con `en.md` y `es.md`; el nombre de la carpeta es la dirección.
- `src/data/`: los datos que se repiten. `journal.ts` tiene los temas del diario, `site.ts` los títulos y descripciones.
- `src/pages/`: las direcciones. Cada archivo une una vista con un idioma.
- `src/scripts/site.ts`: lo interactivo.
- `scripts/markdown-pages.mjs`: al compilar, escribe la versión en texto de cada página para agentes de IA (`/career.md`, `/es/career.md`). Sale del mismo HTML, así que no hay que mantenerla aparte. Lo marcado con `data-skip` no se incluye.

## Publicación

```sh
npm run publicar
```

Compila, revisa y sube el resultado a la rama `gh-pages`, que GitHub Pages muestra en https://facuo.github.io/facuompre.com/. Hay que guardar los cambios en `main` aparte. Con un dominio propio: `SITE=https://midominio.com BASE=/ npm run publicar`.
