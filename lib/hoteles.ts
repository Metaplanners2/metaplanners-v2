import {listarProveedores, type Proveedor} from './sanity'
import {
  PROVEEDORES_EJEMPLO,
  GALERIA_HOTEL_EJEMPLO,
  FOTOS_PANTALLA_CENTRAL,
  FOTOS_PANTALLA_LATERAL,
  VIDEOS_STAND_EJEMPLO,
  PDFS_STAND_EJEMPLO,
  REDES_STAND_EJEMPLO,
  IMAGEN_FRONTAL_STAND,
  type FotoStand,
  type VideoStandEjemplo,
} from './datos-ejemplo'

export function slugHotel(nombre: string): string {
  return nombre
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export type HotelesResult = {hoteles: Proveedor[]; usandoEjemplos: boolean}

/** Hoteles: primero Sanity si ya hay proveedores reales, si no, los de ejemplo. */
export async function listarHoteles(): Promise<HotelesResult> {
  const reales = await listarProveedores()
  const fuente = reales.length > 0 ? reales : PROVEEDORES_EJEMPLO
  return {
    hoteles: fuente.filter((p) => p.categoria === 'Hoteles'),
    usandoEjemplos: reales.length === 0,
  }
}

export function buscarHotelPorSlug(hoteles: Proveedor[], slug: string): Proveedor | undefined {
  return hoteles.find((h) => slugHotel(h.nombre) === slug)
}

/** Ficha completa de ejemplo: Hotel Real de Minas (datos de su ficha de Metaplanners). */
export const HOTEL_EJEMPLO_PRINCIPAL = PROVEEDORES_EJEMPLO[0]

export type VideoStand = VideoStandEjemplo
export type {FotoStand}

export type ContenidoStand = {
  imagenFrontal: string
  fotosPantallaCentral: FotoStand[]
  fotosPantallaLateral: FotoStand[]
  videos: VideoStand[]
  galeriaHotel: FotoStand[]
  pdfs: {titulo: string; url: string}[]
  redes: {facebook: string; instagram: string}
  descripcionLarga: string
}

/**
 * Contenido del stand de UN hotel: un solo diseño por hotel.
 * Si el hotel ya trae sus datos reales en Sanity (galería, videos,
 * PDFs, redes, descripción larga, imagen del stand), se usan esos;
 * si no, se usan los de ejemplo, para que la vista nunca se vea vacía.
 * Para reemplazar un ejemplo: edita los datos en Sanity o, mientras
 * tanto, en lib/datos-ejemplo.ts.
 */
export function obtenerStandHotel(hotel: Proveedor): ContenidoStand {
  // Normaliza lo que viene de Sanity: la galería y los videos pueden
  // venir como objetos de Sanity (sin src / youtubeId directos); en
  // ese caso se usan los de ejemplo hasta mapearlos con urlFor.
  const galeriaReal = (hotel.galeria ?? []).filter((g) => typeof g.src === 'string' && g.src.length > 0)
  const videosReales: VideoStand[] = (hotel.videosYoutube ?? [])
    .map((v) => {
      const m = v.url?.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/)
      return {titulo: v.titulo || 'Video del stand', pantalla: (v.pantalla === 'Pantalla lateral' ? 'Pantalla lateral' : 'Pantalla central') as VideoStand['pantalla'], youtubeId: v.youtubeId || m?.[1] || '', url: v.url || ''}
    })
    .filter((v) => v.youtubeId.length > 0)
  return {
    imagenFrontal: typeof hotel.standImagen === 'string' && hotel.standImagen ? hotel.standImagen : IMAGEN_FRONTAL_STAND,
    fotosPantallaCentral: FOTOS_PANTALLA_CENTRAL,
    fotosPantallaLateral: FOTOS_PANTALLA_LATERAL,
    videos: videosReales.length ? videosReales : VIDEOS_STAND_EJEMPLO,
    galeriaHotel: galeriaReal.length ? galeriaReal : GALERIA_HOTEL_EJEMPLO,
    pdfs: hotel.pdfs?.length ? hotel.pdfs : PDFS_STAND_EJEMPLO,
    redes: {
      facebook: hotel.facebook || REDES_STAND_EJEMPLO.facebook,
      instagram: hotel.instagram || REDES_STAND_EJEMPLO.instagram,
    },
    descripcionLarga: hotel.descripcionLarga || hotel.descripcion || '',
  }
}
