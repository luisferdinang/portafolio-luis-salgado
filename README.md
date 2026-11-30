# Portafolio — Luis Fernando Salgado

Web estática de currículum y portafolio. No necesita servidor ni base de datos: se puede abrir directamente con `index.html` o publicar con GitHub Pages.

## Ver en local

Abrí `index.html` en el navegador. Todo lo que usa la página está incluido en este repositorio.

## Publicar en GitHub Pages

1. En GitHub, entrá a **Settings → Pages**.
2. En **Build and deployment**, elegí **GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` publica automáticamente la rama `main`.
4. La URL será `https://<tu-usuario>.github.io/portafolio-luis-salgado/`.

Si preferís hacerlo sin Actions: **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Estructura, metadatos, JSON-LD y sprite SVG local |
| `styles.css` | Diseño editorial (papel cálido, tinta y terracota) |
| `script.js` | Menú móvil, filtros, lightbox, modal de publicaciones y formulario `mailto:` |
| `favicon.svg` | Icono del sitio |
| `robots.txt` | Permite indexación |
| `CV-Luis-Fernando-Salgado.pdf` | CV descargable |
| `mi_foto_de_perfil.png` | Retrato (fallback del `<picture>`) |
| `assets/perfil.webp` | Retrato optimizado que carga el navegador |
| `assets/*.webp` | 13 piezas del portafolio + 45 páginas de revista/catálogo |
| `portafolio_files/pdf presetaciones/` | Los 2 PDFs usados por el enlace «Abrir PDF completo» |

## Notas

- La vista previa de la revista y el catálogo usa imágenes WebP ligeras; los PDFs pesados **no se descargan** hasta que se hace clic en «Abrir PDF completo».
- El catálogo se muestra de **dos páginas en dos** (tipo revista abierta) en pantallas grandes, y de una en una en móviles.
- El formulario de contacto abre la app de correo del visitante con el mensaje prellenado e incluye un botón para copiarlo. No hay envíos simulados.
- Dependencias externas: solo las fuentes de Google Fonts (`Outfit` y `Plus Jakarta Sans`). Los iconos son un sprite SVG local, sin CDN.
