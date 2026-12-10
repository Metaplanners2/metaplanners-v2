# Metaplanners versión 2 — código inicial

Hecho a medida, desde cero, con la misma información y estructura de Metaplanners.
Metaplanners Pocket se queda tal cual y después se alimentará de esta plataforma.

## Qué es cada cosa
- **Next.js** — el código de la página. Gratis, código abierto.
- **Sanity** — el panel donde el equipo edita sin programar: cambiar un teléfono, una foto, un salón, un stand. Guardar y se publica al instante.
- **Vercel** — donde vive publicada la página.
- **GitHub** — donde se guarda el código. Usuario: **Metaplanners2**, repositorio sugerido: **metaplanners-v2**.

## Cuentas ya creadas (10 dic 2026)
Correo para las 3: **aperez@metaplanners.com.mx**
- GitHub: usuario Metaplanners2 (falta crear el repositorio metaplanners-v2, público)
- Vercel: proyecto "Metaplanners 2" (falta importar el repositorio)
- Sanity: usuario andres perez, en el paso 1 de 8 (falta terminar y guardar el Project ID)

## Pasos para subirlo (sin contraseñas, no compartirlas)
1. En GitHub: + > New repository > nombre `metaplanners-v2` > Public > Create repository. No subir nada todavía.
2. Subir esta carpeta completa al repositorio (drag & drop en la web de GitHub, o con git).
3. En Vercel: "Empezar a construir" > Import Git Repository > conectar GitHub Metaplanners2 > elegir `metaplanners-v2` > Deploy.
4. En Sanity: terminar los 8 pasos, proyecto "Metaplanners 2". Copiar el **Project ID** que te da al final.
5. En Vercel, en el proyecto: Settings > Environment Variables, agregar:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = tu Project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
6. Redeploy en Vercel. Listo.

## Qué trae ya
- Buscador y filtros por categoría, destino y capacidad (incluye "Menos de 100 personas"; las categorías que no son para grupos, como florerías, no se filtran por capacidad).
- Esquemas de Sanity para: proveedor, hotel, experiencia, meeting planner, DMC, stand y anuncio.
- Campos de ficha completa de hotel, como en Pocket: destino, zona, cadena, categoría, habitaciones totales/sencillas/dobles, suites, salones, m², altura, montaje escuela, servicios, correo, teléfono y sitio web.
- Formularios: contacto y "Quiero aparecer en el buscador" (registro de proveedor).
- Espacio lateral para anuncios premium, con rotación.
- Configurador de stands y modelo 3D: se integra como módulo aparte (el que ya existe en el configurador), no se rehace desde cero.

## Presupuesto (para colaboradores)
- Hacerla y presentarla: **$0**
- Página oficial el siguiente año: **Vercel Pro $20 USD/mes (~$240 USD/año)**, Sanity Free $0, Next.js $0, GitHub Free $0. Dominio que ya tienen.

## Capacitación básica
Ver `CAPACITACION-BASICA.md`. Nadie del equipo necesita aprender a programar: solo usar el panel de Sanity como un formulario.
