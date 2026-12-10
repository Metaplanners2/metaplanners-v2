import {createClient} from 'next-sanity'
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'tu-project-id-aqui',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-12-10',
  useCdn: true,
})
export async function buscarProveedores(q: string, capacidad?: string) {
  // Las categorías que no son para grupos (florerías, decoración, etc.)
  // no se filtran por capacidad: esParaGrupos == false las deja pasar siempre.
  return client.fetch(
    `*[_type == "proveedor" && (nombre match $q || destino match $q || categoria match $q)] | order(nombre asc)`,
    {q: `*${q}*`}
  )
}
