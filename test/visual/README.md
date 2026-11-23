# Regresión visual

Las capturas cubren el catálogo completo en tres estados:

| Captura | Tema | Densidad |
|---|---|---|
| `catalog-light.png` | claro | comfortable |
| `catalog-dark.png` | oscuro | comfortable |
| `catalog-compact.png` | claro | compact |

## Umbral

`playwright.config.ts` fija el criterio:

- Como máximo **0.1 % de píxeles distintos** (`maxDiffPixelRatio: 0.001`).
- Cada píxel distinto debe superar un delta de color de **0.15** por canal (`threshold: 0.15`) para contar.
- Animaciones desactivadas, `caret: hide`, escala CSS y `prefers-reduced-motion: reduce`.

Un cambio de layout, color o tipografía por encima de ese umbral falla el job `visual`.

## Ejecutar en local

Hace falta la misma imagen que usa CI para que las fuentes y el navegador coincidan:

```sh
docker run --rm --ipc=host \
  -v "$PWD:/work" -w /work \
  mcr.microsoft.com/playwright:v1.65.1-jammy \
  bash -lc "npm i -g pnpm@11.25.0 && pnpm install --frozen-lockfile && pnpm catalog:build && pnpm test:visual"
```

## Actualizar capturas

Solo cuando el cambio visual es intencional:

```sh
docker run --rm --ipc=host \
  -v "$PWD:/work" -w /work \
  mcr.microsoft.com/playwright:v1.65.1-jammy \
  bash -lc "npm i -g pnpm@11.25.0 && pnpm install --frozen-lockfile && pnpm catalog:build && pnpm test:visual:update"
```

Las capturas viven en `test/visual/catalog.spec.ts-snapshots/` y se versionan. Revisa el diff de la imagen antes de commitear: una captura actualizada sin justificación oculta una regresión.

## Por qué una imagen fija

El renderizado depende del navegador y de las fuentes del sistema. Generar y comparar dentro de `mcr.microsoft.com/playwright:v1.65.1-jammy` elimina esa variable; usar el navegador del host produce diferencias espurias.
