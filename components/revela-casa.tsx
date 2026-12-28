"use client"

import { useEffect, useRef } from "react"

/** A Casa do Chef aparece em traço e vira imagem conforme a página rola. */
export function RevelaCasa() {
  const secao = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = secao.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let quadro = 0
    const medir = () => {
      quadro = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))
      // Começa em traço, passa a pena e deixa um respiro com a imagem pronta.
      el.style.setProperty("--r", Math.min(1, Math.max(0, (p - 0.12) / 0.68)).toFixed(4))
    }
    const pedir = () => (quadro ||= requestAnimationFrame(medir))
    medir()
    addEventListener("scroll", pedir, { passive: true })
    addEventListener("resize", pedir)
    return () => {
      removeEventListener("scroll", pedir)
      removeEventListener("resize", pedir)
      cancelAnimationFrame(quadro)
    }
  }, [])

  return (
    <section ref={secao} className="revela" id="chef" aria-labelledby="t-chef">
      <div className="revela-palco">
        <img src="/projetos/chef/traco.webp" alt="" width={1600} height={837} loading="lazy" />
        <img
          className="revela-foto"
          src="/projetos/chef/foto.webp"
          alt="Casa do Chef: telhado cerâmico aparente, paredes cinza, pedra na entrada e garagem coberta"
          width={1600}
          height={837}
          loading="lazy"
        />
        <i className="revela-pena" aria-hidden="true" />
        <div className="revela-texto">
          <h2 id="t-chef">Casa do Chef</h2>
          <p>Uma casa que gira em torno da cozinha.</p>
        </div>
      </div>
    </section>
  )
}
