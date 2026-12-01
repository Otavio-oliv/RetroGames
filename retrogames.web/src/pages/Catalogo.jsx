import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import CardJogo from '../components/CardJogo'
import Paginacao from '../components/Paginacao'
import SelecaoPersonalizada from '../components/SelecaoPersonalizada'

import {
  Carregando,
  MensagemErro,
  EstadoVazio,
} from '../components/MensagensEstado'

import {
  jogoApi,
  plataformaApi,
  generoApi,
} from '../services/servicos'

import { obterMensagemErro } from '../services/erros'

const TAMANHO_PAGINA = 12

function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams()

  const buscaUrl = searchParams.get('busca') || ''
  const idPlataforma = searchParams.get('idPlataforma') || ''
  const idGenero = searchParams.get('idGenero') || ''

  const pagina = Math.max(
    1,
    Number(searchParams.get('pagina')) || 1
  )

  const [plataformas, setPlataformas] = useState([])
  const [generos, setGeneros] = useState([])

  const [jogos, setJogos] = useState([])
  const [totalItens, setTotalItens] = useState(0)
  const [totalPaginas, setTotalPaginas] = useState(0)

  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [erroFiltros, setErroFiltros] = useState('')

  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarFiltros() {
      try {
        const [listaPlataformas, listaGeneros] = await Promise.all([
          plataformaApi.listar(),
          generoApi.listar(),
        ])

        if (ativo) {
          setPlataformas(listaPlataformas)
          setGeneros(listaGeneros)
          setErroFiltros('')
        }
      } catch (erro) {
        if (ativo) {
          setErroFiltros(obterMensagemErro(erro))
        }
      }
    }

    carregarFiltros()

    return () => {
      ativo = false
    }
  }, [])

  useEffect(() => {
    let ativo = true

    async function carregarJogos() {
      setCarregando(true)
      setErro('')

      const parametros = {
        pagina,
        tamanhoPagina: TAMANHO_PAGINA,
      }

      if (buscaUrl.trim()) {
        parametros.busca = buscaUrl.trim()
      }

      if (idPlataforma) {
        parametros.idPlataforma = Number(idPlataforma)
      }

      if (idGenero) {
        parametros.idGenero = Number(idGenero)
      }

      try {
        const resultado = await jogoApi.listar(parametros)

        if (ativo) {
          setJogos(resultado.itens)
          setTotalItens(resultado.totalItens)
          setTotalPaginas(resultado.totalPaginas)
        }
      } catch (erro) {
        if (ativo) {
          setErro(obterMensagemErro(erro))
          setJogos([])
          setTotalItens(0)
          setTotalPaginas(0)
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarJogos()

    return () => {
      ativo = false
    }
  }, [buscaUrl, idPlataforma, idGenero, pagina, tentativa])

  function atualizarFiltro(nome, valor) {
    const novosParametros = new URLSearchParams(searchParams)

    if (valor) {
      novosParametros.set(nome, valor)
    } else {
      novosParametros.delete(nome)
    }

    novosParametros.set('pagina', '1')
    setSearchParams(novosParametros)
  }

  function handleBuscar(event) {
    event.preventDefault()

    const novosParametros = new URLSearchParams(searchParams)
    const formulario = new FormData(event.currentTarget)
    const busca = String(formulario.get('busca') || '').trim()

    if (busca) {
      novosParametros.set('busca', busca)
    } else {
      novosParametros.delete('busca')
    }

    novosParametros.set('pagina', '1')
    setSearchParams(novosParametros)
  }

  function mudarPagina(novaPagina) {
    const novosParametros = new URLSearchParams(searchParams)
    novosParametros.set('pagina', String(novaPagina))
    setSearchParams(novosParametros)
  }

  function tentarNovamente() {
    setTentativa((valorAtual) => valorAtual + 1)
  }

  const opcoesPlataformas = [
    { value: '', label: 'Todas as plataformas' },
    ...plataformas.map((plataforma) => ({
      value: String(plataforma.id),
      label: plataforma.nome,
    })),
  ]

  const opcoesGeneros = [
    { value: '', label: 'Todos os gêneros' },
    ...generos.map((genero) => ({
      value: String(genero.id),
      label: genero.nome,
    })),
  ]

  return (
    <div className="catalogo">
      <section className="catalogo-hero mb-4">
        <div className="catalogo-hero__conteudo">
          <span className="catalogo-selo">
            <span className="catalogo-selo__ponto" />
            PLAYER 1 READY
          </span>

          <h1 className="catalogo-hero__titulo">
            Catálogo de Jogos
          </h1>

          <p className="catalogo-hero__descricao">
            Sua próxima aventura começa aqui. Explore os clássicos
            e encontre seu próximo jogo favorito.
          </p>

          <div className="catalogo-hero__detalhe" aria-hidden="true">
            <span>INSERT COIN</span>
            <span>PRESS START</span>
          </div>
        </div>

        <div className="catalogo-hero__sol" aria-hidden="true">
          <span />
        </div>
      </section>

      <form
        onSubmit={handleBuscar}
        className="card catalogo-filtros shadow-sm mb-4"
      >
        <div className="catalogo-filtros__cabecalho">
          <div>
            <span className="catalogo-etiqueta">ARCADE SEARCH</span>
            <h2 className="h5 mb-0">Encontre seu jogo</h2>
          </div>
          <span className="catalogo-filtros__icone" aria-hidden="true" />
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label htmlFor="busca" className="form-label">
              Buscar jogo
            </label>

            <input
              id="busca"
              type="search"
              className="form-control"
              name="busca"
              placeholder="Digite o nome do jogo..."
              key={buscaUrl}
              defaultValue={buscaUrl}
            />
          </div>

          <div className="col-12 col-md-3">
            <label htmlFor="plataforma" className="form-label">
              Plataforma
            </label>

            <SelecaoPersonalizada
              id="plataforma"
              label="Plataforma"
              valor={idPlataforma}
              opcoes={opcoesPlataformas}
              aoAlterar={(valor) =>
                atualizarFiltro('idPlataforma', valor)
              }
            />
          </div>

          <div className="col-12 col-md-3">
            <label htmlFor="genero" className="form-label">
              Gênero
            </label>

            <SelecaoPersonalizada
              id="genero"
              label="Gênero"
              valor={idGenero}
              opcoes={opcoesGeneros}
              aoAlterar={(valor) =>
                atualizarFiltro('idGenero', valor)
              }
            />
          </div>

          <div className="col-12 d-flex flex-column flex-sm-row gap-2 catalogo-filtros__acoes">
            <button type="submit" className="btn btn-primary catalogo-botao-buscar">
              Buscar jogos
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setSearchParams({})}
            >
              Limpar filtros
            </button>
          </div>
        </div>
      </form>

      {erroFiltros && (
        <MensagemErro mensagem={`Erro ao carregar os filtros: ${erroFiltros}`} />
      )}

      <div className="catalogo-resultados mb-3">
        <div>
          <span className="catalogo-etiqueta">SELEÇÃO ARCADE</span>
          <h2 className="h5 mb-0">Jogos encontrados</h2>
        </div>

        {!carregando && !erro && (
          <span className="catalogo-contagem">
            {totalItens} {totalItens === 1 ? 'jogo' : 'jogos'}
          </span>
        )}
      </div>

      {carregando ? (
        <Carregando mensagem="Carregando jogos..." />
      ) : erro ? (
        <MensagemErro
          mensagem={erro}
          aoTentarNovamente={tentarNovamente}
        />
      ) : jogos.length === 0 ? (
        <EstadoVazio mensagem="Nenhum jogo encontrado com os filtros selecionados." />
      ) : (
        <>
          <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4 catalogo-grade">
            {jogos.map((jogo) => (
              <div className="col" key={jogo.id}>
                <CardJogo jogo={jogo} />
              </div>
            ))}
          </div>

          <div className="mt-4">
            <Paginacao
              pagina={pagina}
              totalPaginas={totalPaginas}
              aoMudarPagina={mudarPagina}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default Catalogo
