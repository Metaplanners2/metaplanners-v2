'use client'

import {useEffect, useMemo, useState} from 'react'
import Link from 'next/link'
import VisorStand3D from '../../../components/VisorStand3D'
import {buscarHotelPorSlug, listarHoteles} from '../../../lib/hoteles'
import {PROVEEDORES_EJEMPLO} from '../../../lib/datos-ejemplo'
import type {Proveedor} from '../../../lib/sanity'

export default function FichaHotel({params}: {params: {slug: string}}) {
  const {slug} = params
  // Ficha de ejemplo visible al instante; Sanity la reemplaza si hay datos reales.
  const [hotel, setHotel] = useState<Proveedor | null>(() => buscarHotelPorSlug(PROVEEDORES_EJEMPLO, slug) ?? null)
  const [usandoEjemplos, setUsandoEjemplos] = useState(true)
  const [cargando, setCargando] = useState(false)
  const [ver3D, setVer3D] = useState(false)

  useEffect(() => {
    listarHoteles().then(({hoteles, usandoEjemplos}) => {
      setHotel(buscarHotelPorSlug(hoteles, slug) ?? null)
      setUsandoEjemplos(usandoEjemplos)
      setCargando(false)
    })
  }, [slug])

  const servicios = useMemo(() => hotel?.servicios ?? [], [hotel])

  if (cargando) {
    return <main className="wrap" style={{padding: '40px 16px'}}><p className="sub">Cargando tu información…</p></main>
  }

  if (!hotel) {
    return (
      <main className="wrap" style={{padding: '40px 16px'}}>
        <h1>Hotel no encontrado</h1>
        <p className="sub">Ese hotel no está en la lista todavía. Puede ser que aún no esté publicado en Sanity.</p>
        <p><Link href="/hoteles">← Ver todos los hoteles</Link></p>
      </main>
    )
  }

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

      <main className="wrap ficha">
        <p className="migas"><Link href="/">Inicio</Link> · <Link href="/hoteles">Hoteles</Link> · {hotel.destino}</p>
        {usandoEjemplos && <p className="aviso-ejemplo">Ficha de ejemplo: Sanity aún no tiene proveedores publicados. Cuando publiques este hotel en Sanity, se muestran sus datos reales.</p>}

        <div className="ficha-hero" style={{background: hotel.color || 'linear-gradient(135deg,#5b2a86,#f58220)'}}>
          <span className="etiqueta morado">Hotel · 5 Estrellas</span>
          <h1>{hotel.nombre}</h1>
          <p>{hotel.descripcion}</p>
          <p className="ficha-destino">{hotel.destino}{hotel.zona ? ` · Zona ${hotel.zona}` : ''}</p>
        </div>

        <div className="ficha-grid">
          <div>
            <h2>Información básica</h2>
            <dl className="ficha-datos">
              <div><dt>Destino</dt><dd>{hotel.destino}</dd></div>
              {hotel.zona && <div><dt>Zona</dt><dd>{hotel.zona}</dd></div>}
              {hotel.cadena && <div><dt>Cadena</dt><dd>{hotel.cadena}</dd></div>}
              <div><dt>Categoría</dt><dd>5 Estrellas</dd></div>
              {typeof hotel.habitaciones === 'number' && <div><dt>Habitaciones totales</dt><dd><strong>{hotel.habitaciones}</strong></dd></div>}
              {typeof hotel.sencillas === 'number' && <div><dt>Sencillas</dt><dd>{hotel.sencillas}</dd></div>}
              {typeof hotel.dobles === 'number' && <div><dt>Dobles</dt><dd>{hotel.dobles}</dd></div>}
              {typeof hotel.suites === 'number' && <div><dt>Suites</dt><dd>{hotel.suites}</dd></div>}
              {typeof hotel.salones === 'number' && <div><dt>Salones</dt><dd>{hotel.salones}</dd></div>}
              {typeof hotel.m2 === 'number' && <div><dt>m² totales</dt><dd>{hotel.m2} m²</dd></div>}
              {typeof hotel.m2SalonGrande === 'number' && <div><dt>m² salón grande</dt><dd>{hotel.m2SalonGrande} m²</dd></div>}
              {typeof hotel.altura === 'number' && <div><dt>Altura salón más grande</dt><dd>{hotel.altura} m</dd></div>}
              {typeof hotel.montajeEscuela === 'number' && <div><dt>Montaje escuela</dt><dd><strong>{hotel.montajeEscuela} personas</strong></dd></div>}
            </dl>

            {servicios.length > 0 && (
              <>
                <h2>Servicios</h2>
                <ul className="ficha-servicios">
                  {servicios.map((s) => <li key={s}>✓ {s}</li>)}
                </ul>
              </>
            )}
          </div>

          <aside className="ficha-contacto">
            <h2>Contacto</h2>
            {hotel.correo && <p>✉ <a href={`mailto:${hotel.correo}`}>{hotel.correo}</a></p>}
            {hotel.telefono && <p>☎ <a href={`tel:${hotel.telefono.replace(/\s/g, '')}`}>{hotel.telefono}</a></p>}
            {hotel.sitioWeb && <p>🌐 <a href={hotel.sitioWeb} target="_blank" rel="noreferrer">Sitio web del hotel →</a></p>}
            <a className="btn btn-morado" href={hotel.correo ? `mailto:${hotel.correo}?subject=Evento en ${encodeURIComponent(hotel.nombre)}` : 'https://metaplanners.com.mx/index.php/proveedores'}>Pedir cotización</a>
            <p className="sub">¿Eres este proveedor? <a href="https://metaplanners.com.mx/index.php/proveedores">Actualiza tu ficha en Metaplanners</a></p>
          </aside>
        </div>

        <section id="stand-3d" className="stand-3d">
          <h2>Su stand en 3D</h2>
          <p className="sub">El stand de este hotel: vista frontal, galerías con las 2 pantallas del stand y la información de la mesa principal.</p>
          {!ver3D ? (
            <div className="stand-cta">
              <p>El stand se abre en un visor con 3 pestañas: Vista frontal, Galerías e Información. La vista frontal se gira con el mouse o con el dedo, y se acerca o aleja.</p>
              <button className="btn" type="button" onClick={() => setVer3D(true)}>Ver stand en 3D</button>
            </div>
          ) : (
            <VisorStand3D hotel={hotel} />
          )}
          <p className="sub">¿Quieres este stand con tus colores institucionales? En el configurador eliges los colores y las texturas, y recibes el boceto para tu render 3D.</p>
        </section>

        <p><Link href="/hoteles">← Ver todos los hoteles</Link></p>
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
