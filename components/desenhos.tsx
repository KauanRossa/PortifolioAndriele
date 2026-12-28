"use client"

import { useEffect, useRef, useState } from "react"
import type { Desenho } from "@/lib/dados"
import { Ampliavel } from "./ampliar"

/** Um desenho técnico por vez, escolhido pelo nome. */
export function Desenhos({ titulo, lista }: { titulo: string; lista: Desenho[] }) {
  const [atual, setAtual] = useState(0)
  const [visto, setVisto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)

  // O primeiro desenho se risca quando entra na tela.
  useEffect(() => {
    const olho = new IntersectionObserver(([e]) => e.isIntersecting && (setVisto(true), olho.disconnect()), { rootMargin: "0px 0px -45% 0px" })
    olho.observe(caixa.current!.querySelector(".desenhos-folha")!)
    return () => olho.disconnect()
  }, [])
  return (
    <div ref={caixa} className="desenhos">
      <h2 className="surge">{titulo}</h2>
      <div className="desenhos-nomes" role="group" aria-label={titulo}>
        {lista.map((d, i) => (
          <button key={d.nome} type="button" aria-pressed={i === atual} onClick={() => setAtual(i)}>
            {d.nome}
          </button>
        ))}
      </div>
      <Ampliavel key={`${lista[atual].arquivo}${visto}`} imagem={lista[atual]} className="desenhos-folha" semLegenda />
      <p className="dica">Toque no desenho para ampliar e ler as medidas.</p>
    </div>
  )
}
