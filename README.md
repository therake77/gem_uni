# Sitio del GEM

Sitio estático hecho con [Astro](https://astro.build) y TypeScript. Se publica en GitHub Pages.

## Trabajar en local

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # revisa tipos y genera dist/
```

## Cambiar contenido

Casi todo está en `src/data/`:

- `actividades.ts`: charlas y talleres. Las fechas pasadas desaparecen solas.
- `grupos.ts`: grupos de estudio.
- `recursos.ts`: PDF. El archivo va en `public/recursos/`.
- `lineas.ts`: las seis líneas.

Los conteos ("2 grupos, 1 taller") y la próxima charla de la portada se calculan a partir de estos archivos. Si falta un campo, `npm run build` falla y dice cuál.

## Publicar

Cada push a `main` publica el sitio con `.github/workflows/deploy.yml`. También se reconstruye cada día para quitar las fechas pasadas.

La primera vez: en el repositorio, **Settings → Pages → Source: GitHub Actions**.
