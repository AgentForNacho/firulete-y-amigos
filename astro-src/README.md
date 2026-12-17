# Firulete y Amigos · Astro
Vista previa pública, noindex y sin pedidos, cobros ni stock real. El catálogo contiene conceptos y el carrito usa únicamente almacenamiento local.

## Desarrollo
Requiere Node.js compatible con la versión fijada en package-lock.json. Desde este directorio:
```sh
npm ci --ignore-scripts
npm run dev
npm run build
```
La base de GitHub Pages es `/firulete-y-amigos/`. Inicio, catálogo, carrito, guías y ayuda usan el mismo componente `src/components/Header.astro`. `src/data` contiene el contenido de las rutas, `public` conserva los estilos, scripts nativos y medios de la marca. La salida estática se genera en `dist`.

## Publicación actual
GitHub Pages publica archivos ya compilados desde la raíz de main; no ejecuta npm. Al actualizar la vista previa, publicar `dist` en la raíz, preservando `astro-src/` como fuente reproducible. Incluir `.nojekyll` para servir estáticos sin procesarlos. No habilitar ventas reales en GitHub Pages.

## Dependencias
Astro es la única dependencia directa; el navegador no carga frameworks JS. Bootstrap Icons se usa como SVG local con su licencia MIT y versión en `public/assets/bootstrap-icons`. El lockfile incluye un ajuste a la versión corregida de css-what, transitiva del optimizador de SVG que usa Astro.
