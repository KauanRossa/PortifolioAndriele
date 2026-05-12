"use client"

import { useEffect, useRef, useState } from "react"
import { Ruler, Compass, PenTool, Building2 } from "lucide-react"

function getAge(): number {
  const birthDate = new Date(2006, 3, 14) // 14 de abril de 2006
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate())
  if (!hasBirthdayPassed) age--
  return age
}

function getCurrentPhase(): number {
  const now = new Date()
  const startYear = 2025
  const startMonth = 1 // February (0-indexed)

  let phase = 1
  let year = startYear
  let semesterStart = startMonth

  while (true) {
    // End of current semester: August (month 7) or February next (month 1)
    const nextSemesterMonth = semesterStart === 1 ? 7 : 1
    const nextSemesterYear = semesterStart === 7 ? year + 1 : year

    const nextBoundary = new Date(nextSemesterYear, nextSemesterMonth, 1)
    if (now < nextBoundary) break

    phase++
    semesterStart = nextSemesterMonth
    year = nextSemesterYear
  }

  return Math.min(phase, 10) // Max 10 phases (5 years)
}

const skills = [
  { icon: Ruler, label: "Projeto Arquitetônico", desc: "Plantas, cortes e fachadas" },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const phase = getCurrentPhase()
  const age = getAge()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Section number decoration */}
      <div className="absolute top-24 left-6 lg:left-12 font-mono text-[120px] lg:text-[200px] font-bold text-border/30 leading-none select-none pointer-events-none">
        01
      </div>

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        {/* Section heading */}
        <div
          className={`flex items-center gap-4 mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <h2 className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
            Sobre Mim
          </h2>
        </div>

        {/* Content */}
        <div
          className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          <h3 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Andriele Soares
            <br />
            <span className="text-primary">Melo Ferreira</span>
          </h3>

          <div className="h-px w-full bg-border mb-8" />

          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nascida em 14 de abril de 2006, em Lages, Santa Catarina.
                A arquitetura, para mim, é mais do que construir estruturas — é criar experiências,
                conectar pessoas e transformar ambientes.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Atualmente, estou cursando Arquitetura e Urbanismo desde fevereiro de 2025 na Unesc,
                onde venho aprofundando meus conhecimentos em projeto arquitetônico.
                Junto com a faculdade, trabalho na Construtora Nunes
                desde fevereiro de 2025, onde tenho a oportunidade de vivenciar a prática da construção
                civil.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-border p-5 flex flex-col justify-center">
                <span className="font-mono text-3xl font-bold text-primary">{phase}a</span>
                <p className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mt-1">
                  Fase Atual
                </p>
              </div>
              <div className="border border-border p-5 flex flex-col justify-center">
                <span className="font-mono text-3xl font-bold text-primary">2025</span>
                <p className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mt-1">
                  Início da Graduação
                </p>
              </div>
              <div className="border border-border p-5 flex flex-col justify-center">
                <span className="font-mono text-3xl font-bold text-primary">SC</span>
                <p className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mt-1">
                  Criciúma, Santa Catarina
                </p>
              </div>
              <div className="border border-border p-5 flex flex-col justify-center">
                <span className="font-mono text-3xl font-bold text-primary">{age}</span>
                <p className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mt-1">
                  Anos de Idade
                </p>
              </div>
            </div>
          </div>

          {/* Phase progress bar */}
          <div
            className={`mb-10 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
                Progresso da Graduação
              </span>
              <span className="font-mono text-[10px] text-primary tracking-widest">
                {phase}/10 fases
              </span>
            </div>
            <div className="relative h-1 bg-border">
              <div
                className="absolute top-0 left-0 h-full bg-primary transition-all duration-1000 ease-out"
                style={{ width: isVisible ? `${(phase / 10) * 100}%` : "0%" }}
              />
              {/* Phase markers */}
              <div className="absolute top-0 left-0 w-full h-full flex">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="flex-1 relative">
                    <div
                      className={`absolute right-0 top-1/2 -translate-y-1/2 w-px h-3 ${i < phase ? "bg-primary" : "bg-border"
                        }`}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-between mt-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((p) => (
                <span
                  key={p}
                  className={`font-mono text-[9px] ${p <= phase ? "text-primary" : "text-muted-foreground/40"
                    }`}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.label}
                className="flex items-start gap-3 p-4 border border-border/50 hover:border-primary/40 transition-colors group"
              >
                <div className="p-2 border border-border group-hover:border-primary/40 transition-colors">
                  <skill.icon size={16} className="text-primary" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-foreground block">
                    {skill.label}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
                    {skill.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
