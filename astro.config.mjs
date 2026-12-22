// @ts-check
import { defineConfig } from 'astro/config';

// En GitHub Actions, GITHUB_REPOSITORY vale "usuario/repositorio".
// De ahí salen la dirección del sitio (usuario.github.io) y la ruta base (/repositorio).
// En local queda vacío y el sitio se sirve desde la raíz.
const [usuario, repositorio] = (process.env.GITHUB_REPOSITORY ?? '').split('/');

export default defineConfig({
  site: usuario ? `https://${usuario}.github.io` : undefined,
  base: repositorio ? `/${repositorio}` : '/',
  trailingSlash: 'always',
});
