# stretchiberia.es

Web de Stretch Organic Structures en castellano (`/es/`) e inglés (`/en/`).
Hecha con [Astro](https://astro.build): genera HTML estático, sin servidor ni base de datos.

## Uso

```bash
npm install
npm run dev         # desarrollo en http://localhost:4321
npm run build       # vista previa: muestra avisos "Pendiente" y noindex
npm run build:prod  # producción: sin avisos y indexable
```

La salida queda en `dist/`.

## Estructura

```
src/
  i18n/site.ts       datos de empresa, rutas ES/EN y textos de interfaz
  layouts/Base.astro cabecera, pie, SEO (title, description, canonical, hreflang, Open Graph, Schema.org)
  templates/         plantillas de página con sus textos en ES y EN
  components/        Photo (hueco de foto), DataStrip, CtaBand, Pending
  pages/es, pages/en archivos de ruta (una línea cada uno)
  styles/global.css  dirección de arte B: colores, tipografía, rejilla
  assets/            logotipo original de stretch.pt
```

## Reglas del proyecto

- Solo datos verificados o confirmados por Stretch. Lo que falta se marca con `<Pending>` y no aparece en producción.
- Fotografía real de Stretch únicamente. `<Photo>` es un hueco hasta tener los originales.
- Sin signos de apertura (¿ ¡) en los textos en castellano.
- El formulario de presupuesto todavía no envía (se conecta en la Fase 6).

## Pendiente

Ver el documento maestro del proyecto, sección 10.
