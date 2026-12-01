import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <main className="pagina-404">
      <section className="pagina-404__card">
        <span className="pagina-404__selo">
          SYSTEM MESSAGE // ERROR
        </span>

        <div className="pagina-404__numero">
          404
        </div>

        <h1>OPS!</h1>

        <h2>Página não encontrada</h2>

        <p>
          Parece que você saiu do mapa.
          Essa página não existe ou foi movida para outro lugar.
        </p>

        <div className="pagina-404__acoes">
          <Link to="/" className="btn pagina-404__botao">
            <span aria-hidden="true">←</span>
            Voltar ao catálogo
          </Link>
        </div>

        <span className="pagina-404__rodape">
          RETROGAMES
        </span>
      </section>
    </main>
  )
}

export default NaoEncontrada
