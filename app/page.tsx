'use client'

import {useEffect, useMemo, useState} from 'react'
import {listarProveedores, type Proveedor} from '../lib/sanity'
import {PROVEEDORES_EJEMPLO} from '../lib/datos-ejemplo'

const CATEGORIAS = [
  'Todas', 'Hoteles', 'Meeting Planners', 'DMC', 'Experiencias para eventos',
  'Florerías', 'Decoración', 'Foto y video', 'Mobiliario', 'Audiovisual',
  'Catering', 'Terrazas', 'Centros de convenciones',
]

const CAPACIDADES = [
  {valor: 'todas', texto: 'Cualquier capacidad'},
  {valor: 'menos100', texto: 'Menos de 100 personas'},
  {valor: '100-300', texto: '100 a 300 personas'},
  {valor: '301-500', texto: '301 a 500 personas'},
  {valor: 'mas500', texto: 'Más de 500 personas'},
]

const ANUNCIOS = [
  {
    titulo: 'Corad Event MICE Company',
    texto: 'Donde los viajes corporativos y grandes eventos encuentran su mejor aliado.',
    enlace: 'https://corad.com.mx/',
    boton: 'Solicita una propuesta',
  },
  {
    titulo: 'Tu anuncio aquí',
    texto: 'Anuncio premium para proveedores. Aparece al lado de los resultados y rota cada 8 segundos.',
    enlace: 'https://metaplanners.com.mx/index.php/proveedores',
    boton: 'Quiero anunciarme',
  },
]

function capacidadDe(p: Proveedor): number | null {
  if (typeof p.montajeEscuela === 'number') return p.montajeEscuela
  if (typeof p.capacidadMaxima === 'number') return p.capacidadMaxima
  return null
}

function pasaCapacidad(p: Proveedor, filtro: string): boolean {
  // Las categorías que no son para grupos (florerías, decoración, etc.)
  // no se filtran por capacidad: no se cuentan por volumen ni por persona.
  if (p.esParaGrupos === false) return true
  if (filtro === 'todas') return true
  const c = capacidadDe(p)
  if (c === null) return false
  if (filtro === 'menos100') return c < 100
  if (filtro === '100-300') return c >= 100 && c <= 300
  if (filtro === '301-500') return c > 300 && c <= 500
  if (filtro === 'mas500') return c > 500
  return true
}

export default function Home() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([])
  const [usandoEjemplos, setUsandoEjemplos] = useState(true)
  const [cargando, setCargando] = useState(true)
  const [q, setQ] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [destino, setDestino] = useState('Todos')
  const [capacidad, setCapacidad] = useState('todas')
  const [anuncioIdx, setAnuncioIdx] = useState(0)

  useEffect(() => {
    listarProveedores().then((rows) => {
      if (rows.length > 0) {
        setProveedores(rows)
        setUsandoEjemplos(false)
      } else {
        setProveedores(PROVEEDORES_EJEMPLO)
        setUsandoEjemplos(true)
      }
      setCargando(false)
    })
  }, [])

  useEffect(() => {
    const t = setInterval(() => setAnuncioIdx((i) => (i + 1) % ANUNCIOS.length), 8000)
    return () => clearInterval(t)
  }, [])

  const destinos = useMemo(() => {
    const set = new Set(proveedores.map((p) => p.destino).filter(Boolean))
    return ['Todos', ...Array.from(set).sort()]
  }, [proveedores])

  const recomendaciones = useMemo(
    () => proveedores.filter((p) => p.recomendado).slice(0, 6),
    [proveedores]
  )

  const resultados = useMemo(() => {
    const texto = q.trim().toLowerCase()
    return proveedores.filter((p) => {
      if (categoria !== 'Todas' && p.categoria !== categoria) return false
      if (destino !== 'Todos' && p.destino !== destino) return false
      if (!pasaCapacidad(p, capacidad)) return false
      if (!texto) return true
      const hay = [p.nombre, p.destino, p.categoria, p.cadena, p.descripcion]
        .filter(Boolean).join(' ').toLowerCase()
      return texto.split(/\s+/).every((palabra) => hay.includes(palabra))
    })
  }, [proveedores, q, categoria, destino, capacidad])

  const anuncio = ANUNCIOS[anuncioIdx]

  return (
    <div>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="logo" href="/">
            <span className="logo-m">M</span>
            <span>
              <span className="logo-nombre">Meta<span>Planners</span></span><br />
              <span className="logo-tag">El universo de tus eventos</span>
            </span>
          </a>
          <nav className="nav">
            <a href="/hoteles">Hoteles</a>
            <a href="#resultados">Proveedores</a>
            <a href="#recomendaciones">Recomendaciones</a>
            <a href="#experiencias">Experiencias</a>
            <a href="#porque">¿Por qué Metaplanners?</a>
          </nav>
          <a className="btn" href="https://metaplanners.com.mx/index.php/proveedores">Regístrate como proveedor</a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <span className="ofertas">Ofertas exclusivas</span>
          <h1>Bienvenido al universo<br />de tus <em>eventos</em></h1>
          <p>Descubre hoteles, conecta con proveedores y encuentra experiencias para tu próximo evento. Aprovecha las tarifas especiales y promociones de nuestros aliados.</p>

          <div className="buscador">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Hotel en Cancún para convención de 500 personas"
              aria-label="Buscar proveedor"
            />
            <button className="btn" type="button" onClick={() => document.getElementById('resultados')?.scrollIntoView({behavior: 'smooth'})}>Buscar</button>
          </div>

          <div className="filtros">
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)} aria-label="Categoría">
              {CATEGORIAS.map((c) => <option key={c} value={c}>{c === 'Todas' ? 'Todas las categorías' : c}</option>)}
            </select>
            <select value={destino} onChange={(e) => setDestino(e.target.value)} aria-label="Destino">
              {destinos.map((d) => <option key={d} value={d}>{d === 'Todos' ? 'Todos los destinos' : d}</option>)}
            </select>
            <select value={capacidad} onChange={(e) => setCapacidad(e.target.value)} aria-label="Capacidad">
              {CAPACIDADES.map((c) => <option key={c.valor} value={c.valor}>{c.texto}</option>)}
            </select>
          </div>

          <div className="chips">
            {['Hotel en Cancún', 'DMC en Los Cabos', 'Experiencias para grupos', 'Hotel en CDMX'].map((sugerencia) => (
              <button key={sugerencia} className="chip" type="button" onClick={() => setQ(sugerencia)}>{sugerencia}</button>
            ))}
          </div>

          <div className="stats">
            <span><strong>339+</strong>proveedores</span>
            <span><strong>28</strong>categorías</span>
            <span><strong>32</strong>estados de México</span>
            <span><strong>1</strong>cadena de valor completa</span>
          </div>
        </div>
      </section>

      <main className="wrap main-grid">
        <div>
          <h2 id="recomendaciones">Recomendaciones de la semana</h2>
          <p className="sub">Los aliados destacados para tu próximo evento.</p>
          {cargando ? (
            <p className="sub">Cargando tu información…</p>
          ) : (
            <div className="grid">
              {recomendaciones.map((p) => <Tarjeta key={p.nombre} p={p} />)}
            </div>
          )}

          <h2 id="resultados">Resultados {resultados.length > 0 && `(${resultados.length})`}</h2>
          <p className="sub">Busca por nombre, destino o categoría. Las florerías, decoración y demás servicios que no son para grupos no se filtran por capacidad.</p>
          {usandoEjemplos && !cargando && (
            <p className="aviso-ejemplo">Mostrando datos de ejemplo: Sanity aún no tiene proveedores publicados. Cuando publiques proveedores reales en Sanity, estos ejemplos desaparecen solos.</p>
          )}
          {cargando ? (
            <p className="sub">Cargando tu información…</p>
          ) : resultados.length === 0 ? (
            <div className="sin-resultados">
              No encontramos proveedores con esos filtros. Prueba quitar la capacidad mínima, cambiar el destino o buscar por categoría.
            </div>
          ) : (
            <div className="grid" id="experiencias">
              {resultados.map((p) => <Tarjeta key={p.nombre} p={p} />)}
            </div>
          )}

          <h2 id="porque">¿Por qué Metaplanners?</h2>
          <div className="porque">
            <div><h3>Explora</h3><p>Hoteles, DMC, meeting planners y experiencias en todo México, con fichas completas: habitaciones, salones, m² y montaje escuela.</p></div>
            <div><h3>Conecta</h3><p>Contacto directo con cada proveedor: correo, teléfono y sitio web, sin intermediarios.</p></div>
            <div><h3>Descubre</h3><p>Stands virtuales personalizados y anuncios premium de los aliados de la industria de reuniones.</p></div>
          </div>
        </div>

        <aside className="lateral">
          <div className="anuncio">
            <span className="ofertas">Proveedor Premium</span>
            <h3>{anuncio.titulo}</h3>
            <p>{anuncio.texto}</p>
            <a className="btn btn-blanco" href={anuncio.enlace} target="_blank" rel="noreferrer">{anuncio.boton}</a>
            <small>Anuncio {anuncioIdx + 1} de {ANUNCIOS.length} · rota cada 8 segundos</small>
          </div>
          <div className="caja">
            <h3>¿Quieres aparecer en el buscador?</h3>
            <p>Únete como proveedor y muestra tu hotel, experiencia o servicio a los meeting planners de México.</p>
            <a className="btn btn-morado" href="https://metaplanners.com.mx/index.php/proveedores">Da click aquí para registrarte</a>
          </div>
          <div className="caja">
            <h3>Stands virtuales</h3>
            <p>Presets Lobby, Suite y Penthouse. El cliente elige colores institucionales y texturas, y tú recibes el boceto para tu render 3D.</p>
            <a href="https://metaplanners.com.mx">Ver la plataforma actual →</a>
          </div>
        </aside>
      </main>

      <footer>
        <div className="wrap cols">
          <div>
            <h4>MetaPlanners</h4>
            <p>El universo de tus eventos.</p>
            <p>La plataforma que conecta a meeting planners con la proveeduría de la industria de reuniones en México.</p>
          </div>
          <div>
            <h4>Contacto</h4>
            <p>Email: <a href="mailto:contacto@metaplanners.com.mx">contacto@metaplanners.com.mx</a></p>
            <p>Teléfono: 55 5260 3462</p>
            <p>Calle Herschel 37, Anzures, Miguel Hidalgo, 11590 Ciudad de México</p>
          </div>
          <div>
            <h4>Enlaces</h4>
            <p><a href="https://metaplanners.com.mx">metaplanners.com.mx</a></p>
            <p><a href="https://www.instagram.com/metaplanners_mx/">Instagram @metaplanners_mx</a></p>
            <p><a href="https://www.linkedin.com/company/metaplanners-mx/">LinkedIn</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Tarjeta({p}: {p: Proveedor}) {
  const cap = capacidadDe(p)
  return (
    <article className="card">
      <div className="card-foto" style={{background: p.color || 'linear-gradient(135deg,#5b2a86,#f58220)'}}>
        {p.destino}
      </div>
      <div className="card-cuerpo">
        <span>
          <span className="etiqueta">{p.categoria}</span>
          {' '}{p.ejemplo && <span className="ejemplo-tag">EJEMPLO</span>}
        </span>
        <h3>{p.nombre}</h3>
        {p.descripcion && <p>{p.descripcion}</p>}
        <div className="datos">
          {p.cadena && <span>Cadena: <strong>{p.cadena}</strong></span>}
          {p.zona && <span>Zona: <strong>{p.zona}</strong></span>}
          {typeof p.habitaciones === 'number' && <span><strong>{p.habitaciones}</strong> habitaciones</span>}
          {typeof p.suites === 'number' && <span><strong>{p.suites}</strong> suites</span>}
          {typeof p.salones === 'number' && <span><strong>{p.salones}</strong> salones</span>}
          {typeof p.m2 === 'number' && <span><strong>{p.m2} m²</strong></span>}
          {cap !== null && <span>Escuela: <strong>{cap} personas</strong></span>}
        </div>
        <div className="card-acciones">
          {p.categoria === 'Hoteles' && <a href={`/hoteles/${p.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}>Ver ficha →</a>}
          {p.correo && <a href={`mailto:${p.correo}`}>✉ {p.correo}</a>}
          {p.telefono && <a href={`tel:${p.telefono.replace(/\s/g, '')}`}>☎ {p.telefono}</a>}
          {p.sitioWeb && <a href={p.sitioWeb} target="_blank" rel="noreferrer">Sitio web →</a>}
        </div>
      </div>
    </article>
  )
}
