'use client'

import {useEffect, useMemo, useState} from 'react'
import Link from 'next/link'
import {listarHoteles, slugHotel} from '../../lib/hoteles'
import {PROVEEDORES_EJEMPLO} from '../../lib/datos-ejemplo'
import type {Proveedor} from '../../lib/sanity'

// Estado inicial con los hoteles de ejemplo: la lista se ve al instante y
// Sanity la reemplaza si ya hay hoteles reales publicados.
const HOTELES_EJEMPLO = PROVEEDORES_EJEMPLO.filter((p) => p.categoria === 'Hoteles')

export default function Hoteles() {
  const [hoteles, setHoteles] = useState<Proveedor[]>(HOTELES_EJEMPLO)
  const [usandoEjemplos, setUsandoEjemplos] = useState(true)
  const [cargando, setCargando] = useState(false)
  const [q, setQ] = useState('')
  const [destino, setDestino] = useState('Todos')

  useEffect(() => {
    listarHoteles().then(({hoteles, usandoEjemplos}) => {
      setHoteles(hoteles)
      setUsandoEjemplos(usandoEjemplos)
      setCargando(false)
    })
  }, [])

  const destinos = useMemo(() => ['Todos', ...Array.from(new Set(hoteles.map((h) => h.destino).filter(Boolean))).sort()], [hoteles])
  const lista = useMemo(() => {
    const texto = q.trim().toLowerCase()
    return hoteles.filter((h) => {
      if (destino !== 'Todos' && h.destino !== destino) return false
      if (!texto) return true
      return [h.nombre, h.destino, h.cadena, h.descripcion].filter(Boolean).join(' ').toLowerCase().includes(texto)
    })
  }, [hoteles, q, destino])

  return (
    <div>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <Link className="logo" href="/">
            <span className="logo-m">M</span>
            <span><span className="logo-nombre">Meta<span>Planners</span></span><br /><span className="logo-tag">El universo de tus eventos</span></span>
          </Link>
          <nav className="nav">
            <Link href="/">Buscador</Link>
            <Link href="/hoteles">Hoteles</Link>
            <Link href="/proveedores">Proveedores</Link>
          </nav>
          <a className="btn" href="https://metaplanners.com.mx/index.php/proveedores">Regístrate como proveedor</a>
        </div>
      </header>

      <section className="hero hero-hoteles">
        <div className="wrap">
          <span className="ofertas">Hoteles para eventos</span>
          <h1>Hoteles para tu <em>próximo evento</em></h1>
          <p>Hoteles con fichas completas: habitaciones, salones, m² y montaje escuela. Abre la ficha de cada hotel y mira su stand en 3D.</p>
          <div className="buscador">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar hotel por nombre o destino…" aria-label="Buscar hotel" />
            <select value={destino} onChange={(e) => setDestino(e.target.value)} aria-label="Destino" style={{flex: '1 1 180px', padding: '12px 14px', border: '1px solid var(--borde)', borderRadius: 10, fontSize: 15}}>
              {destinos.map((d) => <option key={d} value={d}>{d === 'Todos' ? 'Todos los destinos' : d}</option>)}
            </select>
          </div>
        </div>
      </section>

      <main className="wrap">
        <h2>Hoteles {lista.length > 0 && `(${lista.length})`}</h2>
        {usandoEjemplos && !cargando && (
          <p className="aviso-ejemplo">Mostrando datos de ejemplo: Sanity aún no tiene proveedores publicados. Cuando publiques hoteles reales en Sanity, estos ejemplos desaparecen solos.</p>
        )}
        {cargando ? <p className="sub">Cargando tu información…</p> : lista.length === 0 ? (
          <div className="sin-resultados">No encontramos hoteles con esos filtros.</div>
        ) : (
          <div className="grid">
            {lista.map((h) => (
              <article className="card" key={h.nombre}>
                <div className="card-foto" style={{background: h.color || 'linear-gradient(135deg,#5b2a86,#f58220)'}}>{h.destino}</div>
                <div className="card-cuerpo">
                  <span><span className="etiqueta">Hotel</span>{' '}{h.ejemplo && <span className="ejemplo-tag">EJEMPLO</span>}</span>
                  <h3>{h.nombre}</h3>
                  {h.descripcion && <p>{h.descripcion}</p>}
                  <div className="datos">
                    {h.cadena && <span>Cadena: <strong>{h.cadena}</strong></span>}
                    {typeof h.habitaciones === 'number' && <span><strong>{h.habitaciones}</strong> habitaciones</span>}
                    {typeof h.salones === 'number' && <span><strong>{h.salones}</strong> salones</span>}
                    {typeof h.montajeEscuela === 'number' && <span>Escuela: <strong>{h.montajeEscuela}</strong></span>}
                  </div>
                  <div className="card-acciones">
                    <Link className="btn" href={`/hoteles/${slugHotel(h.nombre)}`}>Ver ficha →</Link>
                    <Link href={`/hoteles/${slugHotel(h.nombre)}#stand-3d`}>Ver stand en 3D</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="sub" style={{marginTop: 24}}>¿No encontraste tu hotel? <a href="https://metaplanners.com.mx/index.php/proveedores">Regístrate como proveedor</a> · <Link href="/">← Volver al buscador</Link></p>
        <p className="sub">Ejemplo destacado: <Link href="/hoteles/hotel-real-de-minas-san-miguel-de-allende">Hotel Real de Minas San Miguel de Allende</Link> — ficha completa con stand en 3D.</p>
      </main>

      <footer>
        <div className="wrap cols">
          <div><h4>MetaPlanners</h4><p>El universo de tus eventos.</p></div>
          <div><h4>Contacto</h4><p>Email: <a href="mailto:contacto@metaplanners.com.mx">contacto@metaplanners.com.mx</a></p><p>Teléfono: 55 5260 3462</p></div>
          <div><h4>Enlaces</h4><p><a href="https://metaplanners.com.mx">metaplanners.com.mx</a></p></div>
        </div>
      </footer>
    </div>
  )
}
