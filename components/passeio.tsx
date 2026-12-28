"use client"

import { useContext, useEffect, useRef, useState } from "react"
import type { Parada } from "@/lib/dados"
import { Contexto } from "./ampliar"

/** Passeio pelos ambientes: o ponto na planta leva até a imagem dele. */
export function Passeio({
  nome,
  paradas,
  planta,
  nota,
  colorida,
}: {
  nome: string
  paradas: Parada[]
  planta: { arquivo: string; largura: number; altura: number }
  nota: string
  colorida?: boolean
}) {
  const secao = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const [antes, setAntes] = useState(0)
  const ampliar = useContext(Contexto)
  const ir = (n: number) => {
    if (n === i) return
    setAntes(i)
    setI((n + paradas.length) % paradas.length)
  }
  const a = paradas[i]

  // Perto de aparecer, deixa as outras imagens prontas, para a troca não piscar.
  useEffect(() => {
    const olho = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        olho.disconnect()
        paradas.forEach((p) => (new Image().src = p.arquivo))
      },
      { rootMargin: "100% 0px" },
    )
    olho.observe(secao.current!)
    return () => olho.disconnect()
  }, [paradas])

  return (
    <section ref={secao} className="passeio" aria-label={nome}>
      <div className="passeio-fotos">
        <img src={paradas[antes].arquivo} alt="" loading="lazy" />
        <img key={a.arquivo} className="chega" src={a.arquivo} alt={a.nome} loading="lazy" />
      </div>
      <div className="passeio-frente">
        <div className="passeio-texto" aria-live="polite">
          <h2 key={a.nome}>{a.nome}</h2>
          <p>{a.texto}</p>
          <div className="passeio-botoes">
            <button type="button" onClick={() => ir(i - 1)} aria-label="Ambiente anterior">
              <Seta volta />
            </button>
            <button type="button" onClick={() => ir(i + 1)} aria-label="Próximo ambiente">
              <Seta />
            </button>
            <button type="button" className="largo" onClick={() => ampliar(a)}>
              Ver a imagem inteira
            </button>
          </div>
          <p className="passeio-nota">{nota}</p>
        </div>
        <div className="mapa" data-colorida={colorida}>
          <img src={planta.arquivo} alt="" width={planta.largura} height={planta.altura} loading="lazy" />
          {paradas.map((p, n) => (
            <button
              key={p.nome}
              type="button"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-label={`Ir para ${p.nome}`}
              aria-pressed={n === i}
              onClick={() => ir(n)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Seta({ volta }: { volta?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" style={{ transform: volta ? "scaleX(-1)" : undefined }}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}
