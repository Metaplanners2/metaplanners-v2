import {listarProveedores, type Proveedor} from './sanity'
import {PROVEEDORES_EJEMPLO} from './datos-ejemplo'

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
