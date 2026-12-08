# Stretch · stretchiberia.es

Web bilingüe (castellano e inglés) de Stretch Organic Structures, hecha con Astro (HTML estático).

## Estructura

- `src/i18n/site.ts`: datos de empresa (teléfono, email, fábrica, oficina), rutas de cada página en los dos idiomas y textos comunes. El teléfono se cambia **solo aquí** y se actualizan todos los botones, enlaces `tel:` y enlaces de WhatsApp.
- `src/i18n/products.ts`: contenido de las cuatro familias de producto.
- `src/i18n/projects.ts`: proyectos (un montaje por ficha, con todas sus fotos).
- `src/i18n/photos.ts`: fotos y sus textos alternativos. Los originales están en `src/assets/fotos`; Astro genera copias WebP optimizadas al compilar.
- `src/i18n/videos.ts`: vídeos de YouTube (vacío hasta que se suban).
- `src/templates/`: plantillas de página. `src/pages/es` y `src/pages/en`: una entrada por URL.

## Trabajar en local

```
npm install
npm run dev          # http://localhost:4321
npm run build        # vista previa: avisos "Pendiente" visibles y noindex
npm run build:prod   # versión publicable: sin avisos e indexable
```

Variables (copiar `.env.example` como `.env`): `PUBLIC_FORM_ENDPOINT`, `PUBLIC_GA4_ID`, `PUBLIC_GSC_VERIFICATION`.

## Publicar en GitHub Pages

No publicar hasta que estén los datos legales de la empresa (aviso legal y privacidad).

1. Crear el repositorio `stretchiberia` en GitHub y subir este proyecto a la rama `main`.
2. En el repositorio: Settings > Pages > Source: **GitHub Actions**. El flujo `.github/workflows/deploy.yml` compila y publica en cada push a `main`.
3. Formulario: crear un formulario en Formspree (o similar) con destino stretch.iberia@gmail.com y guardar su URL como variable `PUBLIC_FORM_ENDPOINT` (Settings > Secrets and variables > Actions > Variables).
4. Analítica (opcional): crear la propiedad de GA4 y guardar el ID como `PUBLIC_GA4_ID`. Se carga solo si el visitante acepta las cookies.
5. Dominio: en Settings > Pages > Custom domain escribir `stretchiberia.es`. En IONOS, en la zona DNS del dominio, crear los registros que indica GitHub (A hacia 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153, y CNAME de `www` hacia `<usuario>.github.io`). Activar "Enforce HTTPS" cuando GitHub emita el certificado.
6. Search Console: añadir la propiedad `stretchiberia.es`, verificar (variable `PUBLIC_GSC_VERIFICATION` o registro DNS) y enviar `https://stretchiberia.es/sitemap-index.xml`.

## stretch.pt

Esta web no toca stretch.pt, que sigue en portugués y francés con su propio dominio. Si en el futuro se quiere unir todo en un solo dominio, hay que planificar redirecciones 301 página a página para no perder su posicionamiento.
