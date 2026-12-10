# Metaplanners v2 — Stand: Vista frontal / Galerías / Información

## Qué cambió (solo el visor del stand, no toda la página)
Se eliminaron los presets **Lobby / Suite / Penthouse** del visor de stand de Hoteles. Cada hotel tiene ahora **un solo diseño** de stand, con 3 pestañas:
1. **Vista frontal (inicial):** el render del stand de muestra (`public/stands/stand-muestra.jpg`, el render naranja/morado que envió Crisis). Se gira arrastrando con el mouse o el dedo, zoom con la rueda o los botones +/-, botón "Vista inicial" y "Girar solo".
2. **Galerías:** las **2 pantallas del stand** (Pantalla central / Pantalla lateral) con botones **Fotos** y **Videos**. Fotos: close-ups del stand con anterior/siguiente y miniaturas. Videos: enlaces de YouTube embebidos (iframe) + "Ver en YouTube". Debajo, la **galería del hotel con 10 fotos** (Unsplash, de ejemplo), también con anterior/siguiente, miniaturas y contador 1/10.
3. **Información (mesa principal):** **3 folletos**: 1) **PDFs** (botones para ver/descargar los PDFs de ejemplo), 2) **Datos de contacto** (correo, teléfono y sitio web del hotel), 3) **Redes sociales** (Facebook, Instagram y sitio web). Debajo de los 3 folletos, una **breve descripción del hotel**.

Hotel de ejemplo: **Hotel Real de Minas San Miguel de Allende** (214 hab., 7 salones, 500 m², salón grande 594 m², escuela 400, info@realdeminas.com, 415 152 2626, https://www.realdeminas.com).

## Archivos en este ZIP (subir y reemplazar con las mismas rutas)
- `public/stands/stand-muestra.jpg` (nuevo: el render de muestra)
- `components/VisorStand3D.tsx` (reescrito: 3 pestañas, sin presets)
- `lib/datos-ejemplo.ts` (añade: galería de 10 fotos, fotos de las 2 pantallas, videos de YouTube, PDFs, redes y descripción larga)
- `lib/hoteles.ts` (añade `obtenerStandHotel()`: junta los datos del hotel con los ejemplos)
- `lib/sanity.ts` (añade campos opcionales al tipo Proveedor: descripcionLarga, galeria, videosYoutube, pdfs, facebook, instagram, standImagen)
- `app/hoteles/[slug]/page.tsx` (texto del stand actualizado, visor sin preset)
- `app/page.tsx` (la caja "Stands virtuales" ya no menciona los 3 presets)
- `app/globals.css` (estilos de pestañas, vista frontal, galerías, videos y folletos)
- `sanity/schemas/proveedor.ts` (añade los campos del stand en Sanity: descripcionLarga, standImagen, galeria, videosYoutube, pdfs, facebook, instagram)

No se tocó Metaplanners Pocket. No borres `sanity/`, `sanity.config.ts` ni los demás archivos.

## Cómo reemplazar los ejemplos por los datos reales de cada hotel
- En Sanity, en la ficha del hotel: sube su render en **Stand — imagen frontal**, sus **10 fotos** en **Galería del hotel**, los **enlaces de YouTube** en **Videos del stand** (poniendo en qué pantalla va cada uno: Pantalla central o Pantalla lateral), los **PDFs** en **Folletos en PDF**, las cuentas en **Facebook / Instagram** y la **Descripción larga**. Al publicar, el visor usa esos datos y los ejemplos desaparecen solos.
- Mientras tanto, los ejemplos se editan en `lib/datos-ejemplo.ts` (galería, videos, PDFs, redes).

## Cómo subirlo
1. Descomprime este ZIP.
2. En GitHub (Metaplanners2/metaplanners-v2), sube y reemplaza los archivos de arriba con las mismas rutas.
3. Vercel hace el Deploy solo al detectar el cambio; si no, Deployments → Redeploy. Las variables ya están (`NEXT_PUBLIC_SANITY_PROJECT_ID=72mfakax`, `NEXT_PUBLIC_SANITY_DATASET=production`).

## Cómo probar
1. Abre https://metaplanners-v2-web.vercel.app/hoteles y entra a **Hotel Real de Minas**.
2. Dale a **"Ver stand en 3D"** — debe abrir en **Vista frontal** con el render naranja/morado; arrastra para girarlo y prueba + / - y "Vista inicial".
3. Cambia a **Galerías**: elige **Pantalla central** y **Pantalla lateral**, cambia entre **Fotos** y **Videos** (el video se ve embebido y tiene "Ver en YouTube"), y baja a la **galería del hotel: 10 fotos**, con flechas y miniaturas.
4. Cambia a **Información**: deben verse los **3 folletos** (PDFs, Datos de contacto y Redes sociales) y debajo la **breve descripción del hotel**.

## Verificación hecha
- `npm run build` local con Project ID 72mfakax: **éxito** (6 páginas: `/`, `/hoteles`, `/hoteles/[slug]`, `/proveedores`, `/_not-found`).
- Smoke test en servidor local: `/hoteles` 200, ficha de Real de Minas 200, `/stands/stand-muestra.jpg` 200, y en el HTML de la ficha aparecen "Vista frontal", "Galerías" e "Información" y **0** menciones de "Lobby". Caveat: las pestañas Galerías e Información se cargan al abrir el visor (tras "Ver stand en 3D"), por eso sus textos no están en el HTML inicial; se verificaron en el código y en el build, no visualmente en un navegador real.
