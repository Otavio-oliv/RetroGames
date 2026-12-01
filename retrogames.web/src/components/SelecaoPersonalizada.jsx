import { useEffect, useId, useRef, useState } from 'react'

function SelecaoPersonalizada({
  label,
  valor,
  opcoes,
  aoAlterar,
  placeholder = 'Selecione uma opção',
  id: idInformado,
}) {
  const [aberto, setAberto] = useState(false)
  const [indiceAtivo, setIndiceAtivo] = useState(0)
  const referencia = useRef(null)
  const idGerado = useId()
  const id = idInformado || idGerado

  const indiceSelecionado = opcoes.findIndex(
    (opcao) => String(opcao.value) === String(valor)
  )

  const opcaoSelecionada = indiceSelecionado >= 0
    ? opcoes[indiceSelecionado]
    : null

  useEffect(() => {
    function fecharAoClicarFora(event) {
      if (
        referencia.current &&
        !referencia.current.contains(event.target)
      ) {
        setAberto(false)
      }
    }

    document.addEventListener('mousedown', fecharAoClicarFora)
    document.addEventListener('touchstart', fecharAoClicarFora)

    return () => {
      document.removeEventListener('mousedown', fecharAoClicarFora)
      document.removeEventListener('touchstart', fecharAoClicarFora)
    }
  }, [])

  function selecionar(opcao) {
    aoAlterar(opcao.value)
    setAberto(false)
  }

  function handleTeclado(event) {
    if (event.key === 'Escape') {
      setAberto(false)
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()

      if (!aberto) {
        setAberto(true)
        setIndiceAtivo(indiceSelecionado >= 0 ? indiceSelecionado : 0)
      } else {
        setIndiceAtivo((atual) => Math.min(atual + 1, opcoes.length - 1))
      }
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      if (!aberto) {
        setAberto(true)
        setIndiceAtivo(indiceSelecionado >= 0 ? indiceSelecionado : 0)
      } else {
        setIndiceAtivo((atual) => Math.max(atual - 1, 0))
      }
    }

    if (event.key === 'Home' && aberto) {
      event.preventDefault()
      setIndiceAtivo(0)
    }

    if (event.key === 'End' && aberto) {
      event.preventDefault()
      setIndiceAtivo(opcoes.length - 1)
    }

    if (event.key === 'Enter' && aberto && opcoes[indiceAtivo]) {
      event.preventDefault()
      selecionar(opcoes[indiceAtivo])
    }
  }

  return (
    <div className="selecao-personalizada" ref={referencia}>
      <button
        id={id}
        type="button"
        className="selecao-personalizada__gatilho"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-controls={`${id}-opcoes`}
        onClick={() => {
          setAberto((estadoAtual) => !estadoAtual)
          setIndiceAtivo(indiceSelecionado >= 0 ? indiceSelecionado : 0)
        }}
        onKeyDown={handleTeclado}
      >
        <span className={!opcaoSelecionada ? 'selecao-personalizada__placeholder' : ''}>
          {opcaoSelecionada?.label || placeholder}
        </span>

        <span
          className={`selecao-personalizada__seta ${aberto ? 'aberta' : ''}`}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>

      {aberto && (
        <ul
          id={`${id}-opcoes`}
          className="selecao-personalizada__lista"
          role="listbox"
          aria-label={label}
        >
          {opcoes.map((opcao, indice) => {
            const selecionada =
              String(opcao.value) === String(valor)

            return (
              <li key={String(opcao.value)} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selecionada}
                  className={[
                    'selecao-personalizada__opcao',
                    selecionada ? 'selecionada' : '',
                    indiceAtivo === indice ? 'ativa' : '',
                  ].filter(Boolean).join(' ')}
                  onMouseEnter={() => setIndiceAtivo(indice)}
                  onClick={() => selecionar(opcao)}
                >
                  <span>{opcao.label}</span>
                  {selecionada && (
                    <span aria-hidden="true">✓</span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default SelecaoPersonalizada
