# Registro de ingesta — `nuevo portafolio`

Este archivo evita agregar dos veces lo mismo. **Antes de incorporar archivos nuevos, revisá esta tabla.** Si el archivo de origen ya aparece acá, no se vuelve a procesar.

Carpeta vigilada: `C:\Users\luisferdinang\Desktop\luis curriculum\nuevo portafolio`

## Flujo de trabajo acordado

- Después de cada cambio, **probar en local y pedir confirmación antes de hacer commit o push a GitHub**. No publicar automáticamente.

## Cómo usar el registro

1. Listar los archivos de `nuevo portafolio` (incluyendo subcarpetas).
2. Comparar **nombre + ruta relativa + SHA-256** con la tabla de abajo.
3. Procesar solo lo que **no** esté registrado.
4. Después de agregarlo a la web, **agregar una fila nueva** a la tabla con la fecha, el hash y los archivos generados.
5. Si un archivo ya registrado cambia (otro SHA-256), tratarlo como una versión nueva y registrarlo con otra fila, indicando que reemplaza a la anterior.

## Archivos ya agregados

| Fecha | Archivo de origen (ruta relativa) | Tamaño original | SHA-256 | Archivos generados en la web | Uso en `index.html` | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-11-30 | `presentaciones/Presentacion Grupo 1, Genética.pdf` | 8,96 MB | `4dd076648db5ec95fb1d95093bd64d1e0eb37112422907cbdfc4546dc7238588` | `assets/presentacion-genetica-01.webp` … `-45.webp` (1,79 MB) + `assets/pdfs/presentacion-genetica.pdf` (4,01 MB) | Tarjeta “Presentación: Genética”, filtro **Presentaciones**, modal `presentacion-genetica` | Agregado |
| 2026-11-30 | `presentaciones/estado bolivar.pdf` | 22,02 MB | `76b6416b9e9a8f9f969b3b8e65842855a9c54afdf622a4c890552c4e86303f10` | `assets/estado-bolivar-01.webp` … `-24.webp` (0,95 MB) + `assets/pdfs/estado-bolivar.pdf` (3,81 MB) | Tarjeta “Estado Bolívar”, filtro **Presentaciones**, modal `estado-bolivar` | Agregado |
| 2026-11-30 | `presentaciones/presentacion peste porcina y diarrea viral bovina.pdf` | 24,49 MB | `2b77cc9d4a766faae4268aaf01daa4a51fd689c5a7381e4323066ee3e6f3dfa2` | `assets/peste-porcina-01.webp` … `-19.webp` (0,68 MB) + `assets/pdfs/peste-porcina-y-dvb.pdf` (2,88 MB) | Tarjeta “Peste Porcina y Diarrea Viral Bovina”, filtro **Presentaciones**, modal `peste-porcina` | Agregado |
| 2026-11-30 | `Invitación animada 1.gif` | 37,14 MB | `c03d6204799b4dd25c518c19e4a2d216be230750fa81ef1a6cf21b0e309b5d1a` | `assets/invitacion-valle-reposteria.webp` (4,11 MB, WebP animado de 150 fotogramas) | Tarjeta “Invitación Animada Valle Repostería”, filtro **Invitaciones**, lightbox | Agregado |
| 2026-11-30 | `logo del valle reposteri.png` | 1,57 MB | `8669d003c8bb477c99aaf791bcc953c1d566e99e7da571cf493e5e20fa7f9cfc` | `assets/logo-valle-reposteria.webp` (0,15 MB, 1000×1000 con transparencia) | Tarjeta “Logo Valle Repostería”, filtro **Flyers / Publicidad**, lightbox | Agregado |

**Resumen de esta ingesta:** 5 archivos de origen, 94,18 MB → 18,38 MB de archivos publicados (≈80 % menos). Los PDF originales se dejaron intactos en la carpeta de origen; la web usa las copias comprimidas de `assets/pdfs/`.

## Archivos que ya existían antes (no reagregar)

Estos no vinieron de `nuevo portafolio` y ya están publicados:

- `portafolio_files/pdf presetaciones/revista Epicentro .pdf` → modal `revista`
- `portafolio_files/pdf presetaciones/catalogo domus.pdf.pdf` → modal `catalogo`
- `assets/flyer-*.webp`, `assets/infografia-*.webp`, `assets/invitacion-*.webp`, `assets/panfleto-corporativo.webp`, `assets/perfil.webp`
- `CV-Luis-Fernando-Salgado.pdf`, `mi_foto_de_perfil.png`

## Convención para futuras ingestas

- **PDF:** comprimir con `rewrite_images(dpi_threshold=150, dpi_target=96, quality=72)` y guardar con `garbage=4, deflate=True, deflate_images=True, clean=True` en `assets/pdfs/<nombre-ascii>.pdf`. Renderizar cada página a 960 px de ancho en WebP (calidad 78) con nombre `<clave>-NN.webp`. Agregar la clave a `pdfCollections` en `script.js` con `ratio: '16 / 9'` si es diapositiva, y una tarjeta con `data-preview="<clave>"`.
- **GIF animado:** convertir a WebP animado muestreando 1 de cada 2 fotogramas, 560 px de ancho, calidad 55, `duration=60`, `loop=0`.
- **Imagen estática:** WebP con calidad 85–90 y lado máximo 1000 px, conservando transparencia si la tiene.
- Siempre actualizar este archivo en el mismo commit en que se agregan los assets.
