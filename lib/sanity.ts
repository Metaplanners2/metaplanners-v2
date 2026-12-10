import {createClient} from 'next-sanity'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'tu-project-id-aqui',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-12-10',
  useCdn: true,
})

export type Proveedor = {
  _id?: string
  nombre: string
  categoria: string
  destino: string
  zona?: string
  cadena?: string
  descripcion?: string
  descripcionLarga?: string
  galeria?: {src: string; titulo: string}[]
  videosYoutube?: {titulo: string; pantalla: string; youtubeId: string; url: string}[]
  pdfs?: {titulo: string; url: string}[]
  facebook?: string
  instagram?: string
  standImagen?: string
  habitaciones?: number
  sencillas?: number
  dobles?: number
  suites?: number
  salones?: number
  m2?: number
  m2SalonGrande?: number
  altura?: number
  montajeEscuela?: number
  capacidadMaxima?: number
  servicios?: string[]
  correo?: string
  telefono?: string
  sitioWeb?: string
  esParaGrupos?: boolean
  ejemplo?: boolean
  recomendado?: boolean
  color?: string
}

const QUERY = `*[_type == "proveedor"] | order(nombre asc){
  _id, nombre, categoria, destino, zona, cadena, descripcion,
  habitaciones, sencillas, dobles, suites, salones, m2, altura,
  montajeEscuela, servicios, correo, telefono, sitioWeb, esParaGrupos,
  descripcionLarga, galeria, videosYoutube, pdfs, facebook, instagram, standImagen
}`

/** Trae todos los proveedores de Sanity. Devuelve [] si Sanity está vacío o falla. */
export async function listarProveedores(): Promise<Proveedor[]> {
  try {
    const rows = await client.fetch<Proveedor[]>(QUERY)
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

export async function buscarProveedores(q: string, capacidad?: string) {
  // Las categorías que no son para grupos (florerías, decoración, etc.)
  // no se filtran por capacidad: esParaGrupos == false las deja pasar siempre.
  return client.fetch(
    `*[_type == "proveedor" && (nombre match $q || destino match $q || categoria match $q)] | order(nombre asc)`,
    {q: `*${q}*`}
  )
}
