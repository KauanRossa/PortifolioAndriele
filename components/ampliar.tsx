"use client"

import { createContext, useContext, useRef, useState, type ReactNode } from "react"
import type { Desenho } from "@/lib/dados"

export const Contexto = createContext<(d: Desenho) => void>(() => {})

/** Janela única que mostra qualquer imagem em tamanho grande. */
export function JanelaDeImagem({ children }: { children: ReactNode }) {
  const janela = useRef<HTMLDialogElement>(null)
  const [atual, setAtual] = useState<Desenho | null>(null)

  return (
    <Contexto.Provider
      value={(d) => {
        setAtual(d)
        janela.current?.showModal()
      }}
    >
      {children}
      <dialog
        ref={janela}
        className="janela"
        aria-label={atual?.nome}
        onClick={(e) => e.target === e.currentTarget && janela.current?.close()}
      >
        <div className="janela-topo">
          <p>{atual?.nome}</p>
          <button type="button" onClick={() => janela.current?.close()}>
            Fechar
          </button>
        </div>
        <div className="janela-imagem" tabIndex={0} data-em-pe={(atual && atual.altura > atual.largura) || undefined}>
          {atual && <img src={atual.arquivo} alt={atual.nome} width={atual.largura} height={atual.altura} />}
        </div>
      </dialog>
    </Contexto.Provider>
  )
}

export function BotaoAmpliar({ imagem, children }: { imagem: Desenho; children: ReactNode }) {
  const abrir = useContext(Contexto)
  return (
    <button type="button" className="botao" onClick={() => abrir(imagem)}>
      {children}
    </button>
  )
}

export function Ampliavel({ imagem, className = "", semLegenda }: { imagem: Desenho; className?: string; semLegenda?: boolean }) {
  const abrir = useContext(Contexto)
  return (
    <figure className={className}>
      <button type="button" className="ampliar" onClick={() => abrir(imagem)} aria-label={`Ampliar: ${imagem.nome}`}>
        <img src={imagem.arquivo} alt="" width={imagem.largura} height={imagem.altura} loading="lazy" />
      </button>
      {!semLegenda && <figcaption>{imagem.nome}</figcaption>}
    </figure>
  )
}
