#!/bin/sh
# Compila el sitio, lo revisa y lo publica en GitHub Pages (rama gh-pages).
set -e
export SITE="${SITE:-https://facuo.github.io}" BASE="${BASE:-/facuompre.com}"
npx prettier --check .
npm run check
npm run build
npm test

salida=$(mktemp -d)
trap 'git worktree remove --force "$salida"' EXIT
git fetch origin gh-pages
git worktree add --force -B gh-pages "$salida" origin/gh-pages
git -C "$salida" rm -rq .
cp -R dist/. "$salida"
touch "$salida/.nojekyll"
git -C "$salida" add -A
if git -C "$salida" diff --cached --quiet; then
  echo 'No hay cambios para publicar.'
else
  git -C "$salida" commit -m "Publicar el sitio ($(git rev-parse --short HEAD))"
  git -C "$salida" push origin gh-pages
fi
