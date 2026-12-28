"use client"

import { useEffect, useRef, useState } from "react"

/** A planta em linhas e a planta em cores, uma sobre a outra. Arrastar troca uma pela outra. */
export function Comparador({
  cor,
  linha,
  largura,
  altura,
  texto,
  colorida,
}: {
  cor: { arquivo: string; alt: string }
  linha: { arquivo: string; alt: string }
  largura: number
  altura: number
  texto: string
  /** Quando a planta em linhas também tem cores. */
  colorida?: boolean
}) {
  const caixa = useRef<HTMLDivElement>(null)
  const mexeu = useRef(false)
  const [corte, setCorte] = useState(100)

  // Ao aparecer na tela, abre sozinho até a metade, uma vez só.
  useEffect(() => {
    const el = caixa.current
    if (!el) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCorte(50)
      return
    }
    let quadro = 0
    const olho = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        olho.disconnect()
        const inicio = performance.now()
        const passo = (t: number) => {
          if (mexeu.current) return
          const p = Math.min((t - inicio) / 1500, 1)
          setCorte(100 - 50 * (1 - Math.pow(1 - p, 3)))
          if (p < 1) quadro = requestAnimationFrame(passo)
        }
        quadro = requestAnimationFrame(passo)
      },
      { threshold: 0.35 },
    )
    olho.observe(el)
    return () => {
      olho.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [])

  const mover = (x: number) => {
    const r = caixa.current!.getBoundingClientRect()
    mexeu.current = true
    setCorte(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }

  return (
    <div className="comparador">
      <div
        ref={caixa}
        className="comparador-caixa"
        data-colorida={colorida}
        style={{ aspectRatio: `${largura} / ${altura}` }}
        onPointerDown={(e) => {
          if (e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          mover(e.clientX)
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && mover(e.clientX)}
      >
        <img src={cor.arquivo} alt={cor.alt} width={largura} height={altura} draggable={false} loading="lazy" />
        <img
          src={linha.arquivo}
          alt={linha.alt}
          width={largura}
          height={altura}
          loading="lazy"
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - corte}% 0 0)` }}
        />
        <div className="comparador-linha" style={{ left: `${corte}%` }} aria-hidden="true">
          <span>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>
      </div>
      <label className="comparador-controle">
        <span>{texto}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(corte)}
          aria-valuetext={`${Math.round(corte)}% desenho, ${100 - Math.round(corte)}% cores`}
          onChange={(e) => {
            mexeu.current = true
            setCorte(Number(e.target.value))
          }}
        />
      </label>
    </div>
  )
}
