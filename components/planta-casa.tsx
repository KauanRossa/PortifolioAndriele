"use client"

import { useState } from "react"
import type { Comodo } from "@/lib/dados"

/** Planta da casa com a lista de ambientes: um acende o outro. */
export function PlantaCasa({ nome, arquivo, largura, altura, comodos }: { nome: string; arquivo: string; largura: number; altura: number; comodos: Comodo[] }) {
  const [atual, setAtual] = useState(0)
  const c = comodos[atual]
  return (
    <div className="casa" data-em-pe={altura > largura || undefined}>
      <div className="casa-planta">
        <svg viewBox={`0 0 ${largura} ${altura}`} role="img" aria-label={`${nome} com destaque em ${c.nome}${c.area ? `, ${c.area} metros quadrados` : ""}`}>
          {comodos.map((c, i) => (
            <polygon
              key={c.nome}
              points={c.pontos}
              className={i === atual ? "aceso" : ""}
              onClick={() => setAtual(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAtual(i)}
            />
          ))}
        </svg>
        <img src={arquivo} alt="" width={largura} height={altura} loading="lazy" />
      </div>
      <ul className="casa-lista">
        {comodos.map((c, i) => (
          <li key={c.nome}>
            <button
              type="button"
              aria-pressed={i === atual}
              onClick={() => setAtual(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAtual(i)}
            >
              <span>{c.nome}</span>
              {c.area && <span>{c.area} m²</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
