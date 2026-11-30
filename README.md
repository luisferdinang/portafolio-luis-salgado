# Portafolio — Luis Fernando Salgado

Web estática de currículum y portafolio. No necesita servidor ni base de datos: se puede abrir directamente con `index.html` o publicar con GitHub Pages.

## Ver en local

Abrí `index.html` en el navegador. Todo lo que usa la página está incluido en este repositorio.

## Publicar en GitHub Pages

El repositorio está configurado para publicar desde la rama `main`, raíz del proyecto.

1. En GitHub, entrá a **Settings → Pages**.
2. Confirmá que **Build and deployment → Source** esté en **Deploy from a branch**, con **`main` / `/ (root)`**.
3. La URL será `https://<tu-usuario>.github.io/portafolio-luis-salgado/`.

Cada push a `main` actualiza automáticamente la web publicada.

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
| `assets/*.webp` | Piezas del portafolio + 133 páginas de revistas, catálogo y presentaciones |
| `assets/pdfs/` | 3 presentaciones comprimidas (≈81 % menos que los originales) |
| `portafolio_files/pdf presetaciones/` | Los 2 PDFs originales del visor anterior |
| `REGISTRO-INGESTA.md` | Control de archivos ya incorporados desde `nuevo portafolio` |

## Notas

- La vista previa de revistas, catálogo y presentaciones usa imágenes WebP ligeras; los PDFs **no se descargan** hasta que se hace clic en «Abrir PDF completo».
- El catálogo se muestra de **dos páginas en dos** (tipo revista abierta) en pantallas grandes, y de una en una en móviles. Las presentaciones se muestran de una en una.
- La invitación animada y el logo de Valle Repostería también están optimizados a WebP.
- Antes de agregar más archivos desde `nuevo portafolio`, consultar `REGISTRO-INGESTA.md` para no repetir los que ya se incorporaron.
- Flujo acordado: probar cada cambio en local y pedir confirmación antes de hacer commit/push.
- El formulario de contacto abre la app de correo del visitante con el mensaje prellenado e incluye un botón para copiarlo. No hay envíos simulados.
- Dependencias externas: solo las fuentes de Google Fonts (`Outfit` y `Plus Jakarta Sans`). Los iconos son un sprite SVG local, sin CDN.
