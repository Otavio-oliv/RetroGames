import { Link } from 'react-router-dom'
import { formatarPreco } from '../lib/formato'

function CardJogo({ jogo }) {
  return (
    <article className="card card-jogo h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <div className="card-jogo__topo">
          <span className="card-jogo__identificador">
            GAME #{String(jogo.id).padStart(3, '0')}
          </span>

          {jogo.ativo ? (
            <span className="badge card-jogo__status card-jogo__status--ativo">
              ATIVO
            </span>
          ) : (
            <span className="badge card-jogo__status card-jogo__status--inativo">
              INATIVO
            </span>
          )}
        </div>

        <h3 className="card-jogo__titulo">
          {jogo.nome}
        </h3>

        <p className="card-jogo__plataforma">
          {jogo.nomePlataforma} <span>·</span> {jogo.anoLancamento}
        </p>

        <div className="card-jogo__linha" />

        <p className="card-jogo__condicao">
          <strong>Condição:</strong> {jogo.descricaoCondicao}
        </p>

        {jogo.generos?.length > 0 && (
          <div className="card-jogo__generos">
            {jogo.generos.map((genero) => (
              <span key={genero} className="card-jogo__genero">
                {genero}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <div className="card-jogo__preco-area">
            <span className="card-jogo__preco-legenda">PREÇO</span>
            <p className="card-jogo__preco mb-0">
              {formatarPreco(jogo.preco)}
            </p>
          </div>

          {jogo.estoque > 0 ? (
            <p className="card-jogo__estoque">
              <span className="card-jogo__estoque-ponto" />
              {jogo.estoque} {jogo.estoque === 1 ? 'unidade disponível' : 'unidades disponíveis'}
            </p>
          ) : (
            <p className="card-jogo__esgotado">
              <span className="badge">ESGOTADO</span>
              Sem unidades disponíveis
            </p>
          )}

          <Link
            to={`/jogos/${jogo.id}`}
            className="btn btn-outline-primary card-jogo__botao w-100"
          >
            Ver detalhes <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default CardJogo
