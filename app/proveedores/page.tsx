import Link from 'next/link'

export default function Proveedores() {
  return (
    <main style={{maxWidth: 800, margin: '40px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif'}}>
      <h1>Proveedores</h1>
      <p>El buscador de proveedores está en la página principal, con filtros por categoría, destino y capacidad (incluye &quot;Menos de 100 personas&quot;).</p>
      <p><Link href="/">← Volver al buscador</Link></p>
      <p>¿Quieres aparecer en el buscador? <a href="https://metaplanners.com.mx/index.php/proveedores">Regístrate como proveedor</a>.</p>
    </main>
  )
}
