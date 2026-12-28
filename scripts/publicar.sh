#!/bin/sh
# Compila el sitio, lo revisa y lo publica en https://facuo.github.io/ (repositorio facuO.github.io).
# Ahí también viven páginas que no son de este sitio, como /catalogo/: solo se tocan los archivos
# que publicó este script, anotados en .publicado.
set -e
destino="${DESTINO:-https://github.com/facuO/facuO.github.io}"
export SITE=https://facuo.github.io BASE=/
npx prettier --check .
npm run check
npm run build
npm test

copia=$(mktemp -d)
trap 'rm -rf "$copia"' EXIT
git clone -q --depth 1 "$destino" "$copia"
if [ -f "$copia/.publicado" ]; then
  while IFS= read -r archivo; do
    rm -f "$copia/$archivo"
  done < "$copia/.publicado"
fi
(cd dist && find . -type f | sed 's|^\./||' | sort) > "$copia/.publicado"
cp -R dist/. "$copia"
touch "$copia/.nojekyll"
git -C "$copia" add -A
if git -C "$copia" diff --cached --quiet; then
  echo 'No hay cambios para publicar.'
  exit
fi
git -C "$copia" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" \
  commit -q -m "Publicar el sitio ($(git rev-parse --short HEAD))"
git -C "$copia" show --stat --format=%s HEAD | tail -5
[ -n "$PROBAR" ] || git -C "$copia" push origin HEAD
