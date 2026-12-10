export default function Home() {
  return (
    <main>
      <h1>Metaplanners versión 2</h1>
      <p>Buscador, fichas de proveedores, experiencias, stands y anuncios. La información se edita en Sanity y se publica al instante. Metaplanners Pocket se alimenta de esta plataforma y se queda tal cual.</p>
      <form action="/proveedores" method="get">
        <input name="q" placeholder="Hotel en Cancún para convención de 500 personas" />
        <button type="submit">Buscar</button>
      </form>
    </main>
  )
}
