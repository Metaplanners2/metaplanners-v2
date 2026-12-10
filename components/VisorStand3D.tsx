'use client'

import {useEffect, useRef, useState} from 'react'
import type {Proveedor} from '../lib/sanity'
import {obtenerStandHotel, type FotoStand, type VideoStand} from '../lib/hoteles'

type Pestana = 'frontal' | 'galerias' | 'info'
type Pantalla = 'Pantalla central' | 'Pantalla lateral'
type ModoPantalla = 'Fotos' | 'Videos'

/**
 * Visor de stand — 3 pestañas, un solo diseño por hotel.
 * Ya NO hay presets Lobby / Suite / Penthouse: cada hotel tiene
 * un único stand, con vista frontal, galerías e información.
 */
export default function VisorStand3D({hotel}: {hotel: Proveedor}) {
  const stand = obtenerStandHotel(hotel)
  const [pestana, setPestana] = useState<Pestana>('frontal')

  // --- Vista frontal: girar / acercar el render ---
  const [rotY, setRotY] = useState(0)
  const [rotX, setRotX] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [auto, setAuto] = useState(true)
  const [arrastrando, setArrastrando] = useState(false)
  const ultimo = useRef<{x: number; y: number} | null>(null)
  const autoRef = useRef(auto)
  const arrastrandoRef = useRef(false)
  autoRef.current = auto
  arrastrandoRef.current = arrastrando

  useEffect(() => {
    let raf = 0
    const loop = () => {
      if (autoRef.current && !arrastrandoRef.current) {
        setRotY((v) => {
          const n = v + 0.15
          return n > 12 ? -12 : n
        })
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const vistaInicial = () => {setRotY(0); setRotX(0); setZoom(1)}

  // --- Galerías: pantallas del stand ---
  const [pantalla, setPantalla] = useState<Pantalla>('Pantalla central')
  const [modo, setModo] = useState<ModoPantalla>('Fotos')
  const [idxFotoPantalla, setIdxFotoPantalla] = useState(0)
  const fotosPantalla: FotoStand[] = pantalla === 'Pantalla central' ? stand.fotosPantallaCentral : stand.fotosPantallaLateral
  const videosPantalla: VideoStand[] = stand.videos.filter((v) => v.pantalla === pantalla)
  const [videoSel, setVideoSel] = useState(0)
  const cambiarPantalla = (p: Pantalla) => {setPantalla(p); setIdxFotoPantalla(0); setVideoSel(0)}
  const fotoPantalla = fotosPantalla[Math.min(idxFotoPantalla, fotosPantalla.length - 1)]

  // --- Galerías: galería del hotel (10 fotos) ---
  const [idxGaleria, setIdxGaleria] = useState(0)
  const fotoGaleria = stand.galeriaHotel[Math.min(idxGaleria, stand.galeriaHotel.length - 1)]
  const sig = (n: number, total: number, set: (v: number) => void, i: number) => set((i + n + total) % total)

  return (
    <div className="visor">
      <div className="visor-tabs" role="tablist" aria-label="Secciones del stand">
        {([
          ['frontal', 'Vista frontal'],
          ['galerias', 'Galerías'],
          ['info', 'Información'],
        ] as [Pestana, string][]).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={pestana === id}
            className={pestana === id ? 'visor-tab activo' : 'visor-tab'}
            onClick={() => setPestana(id)}>{label}</button>
        ))}
      </div>

      {pestana === 'frontal' && (
        <div>
          <div className="visor-frontal"
            onPointerDown={(e) => {setArrastrando(true); ultimo.current = {x: e.clientX, y: e.clientY}; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)}}
            onPointerMove={(e) => {
              if (!arrastrando || !ultimo.current) return
              setRotY((v) => Math.min(25, Math.max(-25, v + (e.clientX - ultimo.current!.x) * 0.12)))
              setRotX((v) => Math.min(12, Math.max(-12, v - (e.clientY - ultimo.current!.y) * 0.06)))
              ultimo.current = {x: e.clientX, y: e.clientY}
            }}
            onPointerUp={() => {setArrastrando(false); ultimo.current = null}}
            onPointerLeave={() => {setArrastrando(false); ultimo.current = null}}
            onWheel={(e) => {e.preventDefault(); setZoom((z) => Math.min(2.5, Math.max(1, z - e.deltaY * 0.001)))}}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={stand.imagenFrontal} alt={`Stand de ${hotel.nombre} — vista frontal`}
              draggable={false}
              style={{transform: `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${zoom})`}} />
            <span className="visor-frontal-etiqueta">Stand de {hotel.nombre}</span>
          </div>
          <div className="visor-controles">
            <div className="visor-zoom">
              <button type="button" onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))} aria-label="Acercar">＋</button>
              <button type="button" onClick={() => setZoom((z) => Math.max(1, z - 0.25))} aria-label="Alejar">－</button>
              <button type="button" onClick={vistaInicial}>Vista inicial</button>
              <button type="button" onClick={() => setAuto((v) => !v)}>{auto ? 'Pausar giro' : 'Girar solo'}</button>
            </div>
          </div>
          <p className="sub visor-desc">Arrastra el render para girarlo y usa la rueda o los botones para acercar. Render de muestra — se reemplaza por el stand real de cada hotel en Sanity.</p>
        </div>
      )}

      {pestana === 'galerias' && (
        <div className="visor-galerias">
          <h3>Las 2 pantallas del stand</h3>
          <p className="sub">Elige la pantalla y cambia entre fotos (close-ups del stand) y videos.</p>
          <div className="visor-controles">
            <div className="visor-presets" role="group" aria-label="Pantalla del stand">
              {(['Pantalla central', 'Pantalla lateral'] as Pantalla[]).map((p) => (
                <button key={p} type="button" className={pantalla === p ? 'chip activo' : 'chip'} onClick={() => cambiarPantalla(p)}>{p}</button>
              ))}
            </div>
            <div className="visor-presets" role="group" aria-label="Fotos o videos">
              {(['Fotos', 'Videos'] as ModoPantalla[]).map((m) => (
                <button key={m} type="button" className={modo === m ? 'chip activo' : 'chip'} onClick={() => setModo(m)}>{m}</button>
              ))}
            </div>
          </div>

          {modo === 'Fotos' && fotoPantalla && (
            <div>
              <div className="galeria-principal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fotoPantalla.src} alt={fotoPantalla.titulo} />
                <button type="button" className="galeria-flecha izq" onClick={() => sig(-1, fotosPantalla.length, setIdxFotoPantalla, idxFotoPantalla)} aria-label="Foto anterior">‹</button>
                <button type="button" className="galeria-flecha der" onClick={() => sig(1, fotosPantalla.length, setIdxFotoPantalla, idxFotoPantalla)} aria-label="Foto siguiente">›</button>
              </div>
              <p className="galeria-pie">{fotoPantalla.titulo} · {idxFotoPantalla + 1} / {fotosPantalla.length}</p>
              <div className="miniaturas">
                {fotosPantalla.map((f, i) => (
                  <button key={f.src + i} type="button" className={i === idxFotoPantalla ? 'miniatura activa' : 'miniatura'} onClick={() => setIdxFotoPantalla(i)} aria-label={f.titulo}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.src} alt="" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {modo === 'Videos' && (
            <div>
              {videosPantalla.length > 0 ? (
                <div>
                  <div className="video-embed">
                    <iframe src={`https://www.youtube-nocookie.com/embed/${videosPantalla[Math.min(videoSel, videosPantalla.length - 1)].youtubeId}`}
                      title={videosPantalla[Math.min(videoSel, videosPantalla.length - 1)].titulo}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  </div>
                  <p className="galeria-pie">{videosPantalla[Math.min(videoSel, videosPantalla.length - 1)].titulo} · Video de ejemplo — reemplázalo por el enlace de YouTube real del hotel en Sanity.</p>
                  <div className="visor-presets">
                    {videosPantalla.map((v, i) => (
                      <button key={v.youtubeId} type="button" className={i === videoSel ? 'chip activo' : 'chip'} onClick={() => setVideoSel(i)}>{v.titulo}</button>
                    ))}
                    <a className="chip chip-link" href={videosPantalla[Math.min(videoSel, videosPantalla.length - 1)].url} target="_blank" rel="noreferrer">Ver en YouTube ↗</a>
                  </div>
                </div>
              ) : (
                <p className="sub">Esta pantalla aún no tiene videos. Agrega los enlaces de YouTube del hotel en Sanity.</p>
              )}
            </div>
          )}

          <h3>Galería del hotel · 10 fotos</h3>
          <p className="sub">Fotos de ejemplo — se reemplazan por las 10 fotos reales de cada hotel en Sanity.</p>
          <div className="galeria-principal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fotoGaleria.src} alt={fotoGaleria.titulo} />
            <button type="button" className="galeria-flecha izq" onClick={() => sig(-1, stand.galeriaHotel.length, setIdxGaleria, idxGaleria)} aria-label="Foto anterior">‹</button>
            <button type="button" className="galeria-flecha der" onClick={() => sig(1, stand.galeriaHotel.length, setIdxGaleria, idxGaleria)} aria-label="Foto siguiente">›</button>
          </div>
          <p className="galeria-pie">{fotoGaleria.titulo} · {idxGaleria + 1} / {stand.galeriaHotel.length}</p>
          <div className="miniaturas">
            {stand.galeriaHotel.map((f, i) => (
              <button key={f.src + i} type="button" className={i === idxGaleria ? 'miniatura activa' : 'miniatura'} onClick={() => setIdxGaleria(i)} aria-label={f.titulo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.src} alt="" />
              </button>
            ))}
          </div>
        </div>
      )}

      {pestana === 'info' && (
        <div className="visor-info">
          <h3>La mesa principal · 3 folletos</h3>
          <p className="sub">Lo que el visitante encuentra en la mesa principal del stand.</p>
          <div className="folletos">
            <div className="folleto">
              <span className="folleto-icono">📄</span>
              <h4>PDFs</h4>
              <p>Folletos del hotel para llevar o descargar.</p>
              {stand.pdfs.map((pdf) => (
                <a key={pdf.titulo} className="btn btn-morado folleto-boton" href={pdf.url} target="_blank" rel="noreferrer">{pdf.titulo} ↗</a>
              ))}
              <p className="sub">PDFs de ejemplo — sube los reales del hotel en Sanity.</p>
            </div>
            <div className="folleto">
              <span className="folleto-icono">✉️</span>
              <h4>Datos de contacto</h4>
              <p>Para pedir cotización o reservar tu evento.</p>
              {hotel.correo && <p><strong>Correo:</strong><br /><a href={`mailto:${hotel.correo}`}>{hotel.correo}</a></p>}
              {hotel.telefono && <p><strong>Teléfono:</strong><br /><a href={`tel:${hotel.telefono.replace(/\s/g, '')}`}>{hotel.telefono}</a></p>}
              {hotel.sitioWeb && <p><strong>Sitio web:</strong><br /><a href={hotel.sitioWeb} target="_blank" rel="noreferrer">{hotel.sitioWeb}</a></p>}
            </div>
            <div className="folleto">
              <span className="folleto-icono">📱</span>
              <h4>Redes sociales</h4>
              <p>Sigue al hotel y mira sus eventos.</p>
              <a className="btn folleto-boton" href={stand.redes.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
              <a className="btn folleto-boton" href={stand.redes.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
              {hotel.sitioWeb && <a className="btn btn-morado folleto-boton" href={hotel.sitioWeb} target="_blank" rel="noreferrer">Sitio web ↗</a>}
              <p className="sub">Enlaces de ejemplo — pon las cuentas reales del hotel en Sanity.</p>
            </div>
          </div>
          <div className="hotel-descripcion">
            <h4>Sobre {hotel.nombre}</h4>
            <p>{stand.descripcionLarga}</p>
          </div>
        </div>
      )}
    </div>
  )
}
