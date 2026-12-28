"use client"

import { useEffect, useRef, useState } from "react"
import type { Cena } from "@/lib/cena"

const passos = [
  { ate: 0.24, nome: "Planta", texto: "Tudo começa em linhas, num terreno de 9,90 por 18 metros." },
  { ate: 0.5, nome: "Paredes", texto: "O steel frame sobe e os ambientes aparecem." },
  { ate: 0.74, nome: "Cobertura", texto: "Dois telhados em alturas diferentes marcam os dois blocos." },
  { ate: 1.01, nome: "Luz", texto: "Anoitece e o coworking acende." },
]

/** Abertura: o coworking se constrói em 3D conforme a página rola. */
export function Abertura() {
  const trilho = useRef<HTMLElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)
  const mira = useRef<HTMLDivElement>(null)
  const cena = useRef<Cena | null>(null)
  const arrasto = useRef({ x: 0, giro: 0, atual: 0 })
  const [passo, setPasso] = useState(0)
  const [comecou, setComecou] = useState(false)
  const [final, setFinal] = useState(false)
  const [telhado, setTelhado] = useState(true)
  const [luz, setLuz] = useState(true)
  const [semCena, setSemCena] = useState(false)

  useEffect(() => {
    const el = trilho.current!
    const canvas = tela.current!
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches
    let vivo = true
    let limpar = () => {}

    import("@/lib/cena")
      .then(({ criarCena }) => {
        if (!vivo) return
        const c = criarCena(canvas, innerWidth < 800, parado)
        cena.current = c
        const medir = () => c.tamanho(canvas.clientWidth, canvas.clientHeight)
        const rolar = () => {
          const r = el.getBoundingClientRect()
          const p = parado ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)))
          c.progresso(p, parado)
          el.style.setProperty("--p", String(p))
          document.documentElement.style.setProperty("--topo", r.bottom < 90 ? "1" : "0")
          setComecou(p > 0.03)
          setFinal(p > 0.86)
          setPasso(passos.findIndex((s) => p <= s.ate))
        }
        medir()
        rolar()
        const ro = new ResizeObserver(medir)
        ro.observe(canvas)
        const io = new IntersectionObserver(([e]) => c.ligar(e.isIntersecting))
        io.observe(el)
        addEventListener("scroll", rolar, { passive: true })
        el.dataset.pronto = ""
        limpar = () => {
          ro.disconnect()
          io.disconnect()
          removeEventListener("scroll", rolar)
          c.destruir()
          cena.current = null
        }
      })
      .catch(() => vivo && setSemCena(true))
    return () => {
      vivo = false
      limpar()
    }
  }, [])

  return (
    <section ref={trilho} className="abertura" id="inicio" data-comecou={comecou || undefined} data-final={final || undefined}>
      <div className="abertura-palco">
        {semCena ? (
          <img className="abertura-reserva" src="/projetos/coworking/frente.webp" alt="Fachada do Coworking Unesc ao entardecer" />
        ) : (
          <canvas
            ref={tela}
            role="img"
            aria-label="Modelo 3D do Coworking Unesc, que se constrói da planta até a fachada acesa à noite"
            onPointerDown={(e) => {
              if (e.button !== 0) return
              arrasto.current = { x: e.clientX, giro: arrasto.current.atual, atual: arrasto.current.atual }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                arrasto.current.atual = arrasto.current.giro - (e.clientX - arrasto.current.x) * 0.006
                cena.current?.girar(arrasto.current.atual)
              }
              if (e.pointerType !== "mouse" || !mira.current) return
              const m = cena.current?.medir(e.clientX, e.nativeEvent.offsetY)
              mira.current.style.setProperty("--x", `${e.clientX}px`)
              mira.current.style.setProperty("--y", `${e.nativeEvent.offsetY}px`)
              mira.current.dataset.ativa = ""
              const dentro = m && m.x > -9 && m.x < 19 && m.z > -9 && m.z < 27
              const f = (v: number) => v.toFixed(2).replace(".", ",")
              mira.current.lastElementChild!.textContent = dentro ? `x ${f(m.x)} m  y ${f(m.z)} m` : ""
            }}
            onPointerLeave={() => mira.current && delete mira.current.dataset.ativa}
          />
        )}
        <div ref={mira} className="mira" aria-hidden="true">
          <i />
          <i />
          <span />
        </div>
        <div className="cantos" aria-hidden="true" />

        <div className="nome">
          <h1>
            Andriele
            <br />
            <span>Soares</span>
          </h1>
          <p>Arquitetura e Urbanismo, em Criciúma</p>
          <p className="nome-role">Role a página para construir</p>
        </div>

        <ol className="passos-obra">
          {passos.map((s, i) => (
            <li key={s.nome} data-ativo={i === passo || undefined} data-feito={i < passo || undefined}>
              <strong>{s.nome}</strong>
              <p>{s.texto}</p>
            </li>
          ))}
        </ol>

        <div className="controles" inert={!final}>
          <p>Arraste para girar</p>
          <button
            type="button"
            aria-pressed={!telhado}
            onClick={() => {
              cena.current?.telhado(!telhado)
              setTelhado(!telhado)
            }}
          >
            {telhado ? "Tirar o telhado" : "Pôr o telhado"}
          </button>
          <button
            type="button"
            aria-pressed={!luz}
            onClick={() => {
              cena.current?.luz(!luz)
              setLuz(!luz)
            }}
          >
            {luz ? "Apagar a luz" : "Acender a luz"}
          </button>
        </div>
      </div>
    </section>
  )
}
