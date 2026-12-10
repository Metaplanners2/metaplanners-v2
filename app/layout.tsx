import type {Metadata} from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Metaplanners versión 2 — El universo de tus eventos',
  description: 'Buscador de hoteles, proveedores, experiencias y stands para eventos en México. La información se edita en Sanity y se publica al instante.',
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
