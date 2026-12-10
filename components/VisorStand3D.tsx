'use client'

import {useCallback, useEffect, useRef, useState} from 'react'

export type PresetStand = 'Lobby' | 'Suite' | 'Penthouse'

type Caja = {x: number; y: number; z: number; w: number; h: number; d: number; color: string; borde?: string}
type Punto = {x: number; y: number; z: number}

const PRESETS: Record<PresetStand, {descripcion: string; cajas: Caja[]}> = {
  Lobby: {
    descripcion: 'Friso azul, pantalla central horizontal, torre lateral con pantalla vertical y mostrador doble morado.',
    cajas: [
      {x: 0, y: 3, z: 0, w: 460, h: 6, d: 280, color: '#f58220'},
      {x: 0, y: 95, z: -125, w: 460, h: 190, d: 10, color: '#2e7d32'},
      {x: 0, y: 180, z: -125, w: 460, h: 22, d: 12, color: '#1d2a5e'},
      {x: 0, y: 110, z: -112, w: 220, h: 70, d: 8, color: '#111827'},
      {x: -185, y: 95, z: -40, w: 60, h: 190, d: 60, color: '#5b2a86'},
      {x: -185, y: 120, z: -8, w: 8, h: 90, d: 50, color: '#111827'},
      {x: 150, y: 95, z: -40, w: 60, h: 190, d: 60, color: '#5b2a86'},
      {x: 0, y: 25, z: 40, w: 240, h: 50, d: 70, color: '#5b2a86'},
      {x: 0, y: 52, z: 40, w: 240, h: 6, d: 70, color: '#f58220'},
    ],
  },
  Suite: {
    descripcion: 'Techo curvo azul, columnas moradas, gran pantalla central y mostrador a la derecha.',
    cajas: [
      {x: 0, y: 3, z: 0, w: 460, h: 6, d: 280, color: '#f58220'},
      {x: 0, y: 95, z: -125, w: 460, h: 190, d: 10, color: '#2e7d32'},
      {x: 0, y: 192, z: -60, w: 460, h: 14, d: 160, color: '#1d2a5e'},
      {x: 0, y: 110, z: -112, w: 240, h: 90, d: 8, color: '#111827'},
      {x: -200, y: 95, z: -40, w: 34, h: 190, d: 34, color: '#5b2a86'},
      {x: 200, y: 95, z: -40, w: 34, h: 190, d: 34, color: '#5b2a86'},
      {x: -185, y: 115, z: -8, w: 8, h: 80, d: 50, color: '#111827'},
      {x: 150, y: 25, z: 40, w: 130, h: 50, d: 70, color: '#5b2a86'},
      {x: 150, y: 52, z: 40, w: 130, h: 6, d: 70, color: '#f58220'},
    ],
  },
  Penthouse: {
    descripcion: 'Paneles verdes laterales, franjas moradas en la parte superior, dos pantallas grandes y mostrador angular rosa/morado.',
    cajas: [
      {x: 0, y: 3, z: 0, w: 460, h: 6, d: 280, color: '#f58220'},
      {x: 0, y: 95, z: -125, w: 460, h: 190, d: 10, color: '#7fb3d5'},
      {x: -215, y: 95, z: -40, w: 30, h: 190, d: 180, color: '#2e7d32'},
      {x: 215, y: 95, z: -40, w: 30, h: 190, d: 180, color: '#2e7d32'},
      {x: -120, y: 180, z: -125, w: 200, h: 18, d: 12, color: '#5b2a86'},
      {x: 120, y: 165, z: -125, w: 200, h: 18, d: 12, color: '#5b2a86'},
      {x: -95, y: 110, z: -112, w: 170, h: 80, d: 8, color: '#111827'},
      {x: 95, y: 110, z: -112, w: 170, h: 80, d: 8, color: '#111827'},
      {x: -130, y: 25, z: 40, w: 150, h: 50, d: 70, color: '#ad1457'},
      {x: -130, y: 52, z: 40, w: 150, h: 6, d: 70, color: '#5b2a86'},
    ],
  },
}

function rotar(p: Punto, ry: number, rx: number): Punto {
  const cosY = Math.cos(ry), sinY = Math.sin(ry)
  const x1 = p.x * cosY + p.z * sinY
  const z1 = -p.x * sinY + p.z * cosY
  const cosX = Math.cos(rx), sinX = Math.sin(rx)
  const y2 = p.y * cosX - z1 * sinX
  const z2 = p.y * sinX + z1 * cosX
  return {x: x1, y: y2, z: z2}
}

function sombrear(hex: string, factor: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)))
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)))
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)))
  return `rgb(${r},${g},${b})`
}

export default function VisorStand3D({hotel, presetInicial = 'Lobby'}: {hotel: string; presetInicial?: PresetStand}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rotY = useRef(0.55)
  const rotX = useRef(0.32)
  const zoom = useRef(1)
  const [preset, setPreset] = useState<PresetStand>(presetInicial)
  const [auto, setAuto] = useState(true)
  const [arrastrando, setArrastrando] = useState(false)
  const ultimo = useRef<{x: number; y: number} | null>(null)
  const presetRef = useRef(preset)
  const autoRef = useRef(auto)
  presetRef.current = preset
  autoRef.current = auto

  const dibujar = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr; canvas.height = h * dpr
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, '#1e0a3d'); grad.addColorStop(1, '#3b1a5e')
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h)

    const cajas = PRESETS[presetRef.current].cajas
    const camara = 950 / zoom.current
    const proyectar = (p: Punto) => {
      const r = rotar({x: p.x, y: p.y - 90, z: p.z}, rotY.current, rotX.current)
      const escala = camara / (camara + r.z)
      return {x: w / 2 + r.x * escala * zoom.current, y: h / 2 - r.y * escala * zoom.current, z: r.z, escala}
    }
    type Cara = {pts: {x: number; y: number}[]; prof: number; color: string}
    const caras: Cara[] = []
    for (const c of cajas) {
      const x0 = c.x - c.w / 2, x1 = c.x + c.w / 2
      const y0 = c.y, y1 = c.y + c.h
      const z0 = c.z - c.d / 2, z1 = c.z + c.d / 2
      const v: Punto[] = [
        {x: x0, y: y0, z: z0}, {x: x1, y: y0, z: z0}, {x: x1, y: y1, z: z0}, {x: x0, y: y1, z: z0},
        {x: x0, y: y0, z: z1}, {x: x1, y: y0, z: z1}, {x: x1, y: y1, z: z1}, {x: x0, y: y1, z: z1},
      ]
      const defs: [number[], number][] = [
        [[4, 5, 6, 7], 1.0], [[0, 1, 2, 3], 0.72], [[3, 2, 6, 7], 1.12],
        [[0, 4, 7, 3], 0.82], [[1, 5, 6, 2], 0.82], [[0, 1, 5, 4], 0.6],
      ]
      for (const [idx, factor] of defs) {
        const pts3 = idx.map((i) => v[i])
        const pts = pts3.map(proyectar)
        const prof = pts.reduce((s, p) => s + p.z, 0) / pts.length
        caras.push({pts, prof, color: sombrear(c.color, factor)})
      }
    }
    caras.sort((a, b) => a.prof - b.prof)
    for (const cara of caras) {
      ctx.beginPath()
      ctx.moveTo(cara.pts[0].x, cara.pts[0].y)
      for (let i = 1; i < cara.pts.length; i++) ctx.lineTo(cara.pts[i].x, cara.pts[i].y)
      ctx.closePath()
      ctx.fillStyle = cara.color; ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1; ctx.stroke()
    }
    ctx.fillStyle = 'rgba(255,255,255,0.92)'
    ctx.font = '700 13px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(`Stand ${presetRef.current} · ${hotel}`, w / 2, 24)
    ctx.font = '12px system-ui, sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.65)'
    ctx.fillText('Arrastra para girar · Rueda o botones para zoom', w / 2, h - 14)
  }, [])

  useEffect(() => {
    let raf = 0
    const loop = () => {
      if (autoRef.current && !arrastrando) rotY.current += 0.004
      dibujar()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onResize = () => dibujar()
    window.addEventListener('resize', onResize)
    return () => {cancelAnimationFrame(raf); window.removeEventListener('resize', onResize)}
  }, [dibujar, arrastrando])

  useEffect(() => {dibujar()}, [preset, dibujar])

  return (
    <div className="visor">
      <canvas
        ref={canvasRef}
        className="visor-canvas"
        onPointerDown={(e) => {setArrastrando(true); ultimo.current = {x: e.clientX, y: e.clientY}; (e.target as HTMLElement).setPointerCapture(e.pointerId)}}
        onPointerMove={(e) => {
          if (!arrastrando || !ultimo.current) return
          rotY.current += (e.clientX - ultimo.current.x) * 0.008
          rotX.current = Math.min(0.7, Math.max(0.08, rotX.current + (e.clientY - ultimo.current.y) * 0.005))
          ultimo.current = {x: e.clientX, y: e.clientY}
        }}
        onPointerUp={() => {setArrastrando(false); ultimo.current = null}}
        onPointerLeave={() => {setArrastrando(false); ultimo.current = null}}
        onWheel={(e) => {e.preventDefault(); zoom.current = Math.min(1.8, Math.max(0.6, zoom.current - e.deltaY * 0.001))}}
      />
      <div className="visor-controles">
        <div className="visor-presets" role="group" aria-label="Modelo de stand">
          {(['Lobby', 'Suite', 'Penthouse'] as PresetStand[]).map((p) => (
            <button key={p} type="button" className={preset === p ? 'chip activo' : 'chip'} onClick={() => setPreset(p)}>{p}</button>
          ))}
        </div>
        <div className="visor-zoom">
          <button type="button" onClick={() => {zoom.current = Math.min(1.8, zoom.current + 0.15)}} aria-label="Acercar">＋</button>
          <button type="button" onClick={() => {zoom.current = Math.max(0.6, zoom.current - 0.15)}} aria-label="Alejar">－</button>
          <button type="button" onClick={() => {rotY.current = 0.55; rotX.current = 0.32; zoom.current = 1}}>Vista inicial</button>
          <button type="button" onClick={() => setAuto((v) => !v)}>{auto ? 'Pausar giro' : 'Girar solo'}</button>
        </div>
      </div>
      <p className="sub visor-desc">{PRESETS[preset].descripcion}</p>
    </div>
  )
}
