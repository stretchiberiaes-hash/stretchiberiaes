import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio definitivo de la web nueva (comprado en IONOS).
// Las alternativas de idioma (hreflang) se declaran en el <head> de cada
// página, porque las URL de ES y EN no comparten slug.
export default defineConfig({
  site: 'https://stretchiberia.es',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // La raíz solo redirige a /es/: fuera del sitemap, que lleva la URL canónica.
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') && page !== 'https://stretchiberia.es/',
    }),
  ],
});
