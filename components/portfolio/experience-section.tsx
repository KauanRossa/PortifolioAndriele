"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Building, Calendar, MapPin } from "lucide-react"

function getCurrentPhase(): number {
  const now = new Date()
  const startYear = 2025
  const startMonth = 1 // February (0-indexed)

  let phase = 1
  let year = startYear
  let semesterStart = startMonth

  while (true) {
    const nextSemesterMonth = semesterStart === 1 ? 7 : 1
    const nextSemesterYear = semesterStart === 7 ? year + 1 : year
    const nextBoundary = new Date(nextSemesterYear, nextSemesterMonth, 1)
    if (now < nextBoundary) break
    phase++
    semesterStart = nextSemesterMonth
    year = nextSemesterYear
  }

  return Math.min(phase, 10)
}

function getExperiences() {
  const phase = getCurrentPhase()

  return [
    {
      type: "education",
      icon: GraduationCap,
      title: "Técnico em Edificações",
      role: "Ensino Médio",
      period: "Fevereiro 2022 - Dezembro 2024",
      location: "Criciúma, SC",
      description:
        "Projetos hidrossanitários, instalações elétricas, estabilidade, desenho técnico, AutoCAD e SketchUp.",
      tags: ["Projeto", "Urbanismo", "História", "Representação Gráfica", "AutoCAD", "SketchUp", "Projeto Arquitetônico"],
    },
    {
      type: "education",
      icon: GraduationCap,
      title: "Arquitetura e Urbanismo",
      role: `${phase}a Fase em andamento`,
      period: "Fevereiro 2025 - Presente",
      location: "Criciúma, SC",
      description:
        "Formação acadêmica em Arquitetura e Urbanismo, com disciplinas em projeto arquitetônico, história da arquitetura, urbanismo, conforto ambiental, estruturas e representação gráfica.",
      tags: ["Projeto", "Urbanismo", "História", "Representação Gráfica"],
    },
    {
      type: "work",
      icon: Building,
      title: "Construtora Nunes",
      role: "Estagiária / Auxiliar",
      period: "Fevereiro 2025 - Presente",
      location: "Criciúma, SC",
      description:
        "Utilização do software Volare para lançamento e acompanhamento de licitações, organização e arquivamento de projetos técnicos, e dobragem e organização de plantas, documentos de engenharia e desenvolvimento de projeto.",
      tags: ["Construção Civil", "Projetos", "Licitação", "Excel", "Word"],
    },
  ]
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const experiences = getExperiences()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experiencia"
      className="relative py-24 lg:py-32 bg-secondary/30"
    >
      {/* Blueprint grid subtle */}
      <div className="absolute inset-0 blueprint-grid opacity-10" />

      {/* Section number */}
      <div className="absolute top-24 right-6 lg:right-12 font-mono text-[120px] lg:text-[200px] font-bold text-border/20 leading-none select-none pointer-events-none">
        02
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div
          className={`flex items-center gap-4 mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <h2 className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
            Experiência & Formação
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border" />

          <div className="flex flex-col gap-16">
            {experiences.map((exp, idx) => (
              <div
                key={exp.title}
                className={`relative grid lg:grid-cols-2 gap-8 transition-all duration-700 ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
                  }`}
                style={{ transitionDelay: `${(idx + 1) * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 top-0 z-10">
                  <div className="w-8 h-8 bg-background border border-primary flex items-center justify-center">
                    <exp.icon size={14} className="text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`pl-14 lg:pl-0 ${idx % 2 === 0
                    ? "lg:pr-16 lg:text-right"
                    : "lg:col-start-2 lg:pl-16"
                    }`}
                >
                  <div
                    className={`border border-border bg-card p-6 lg:p-8 hover:border-primary/40 transition-colors duration-300`}
                  >
                    {/* Type badge */}
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 border border-primary/30 mb-4 ${idx % 2 === 0 ? "lg:ml-auto" : ""
                        }`}
                    >
                      <div className="w-1.5 h-1.5 bg-primary" />
                      <span className="font-mono text-[10px] text-primary tracking-widest uppercase">
                        {exp.type === "work" ? "Profissional" : "Acadêmico"}
                      </span>
                    </div>

                    <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-4">
                      {exp.role}
                    </p>

                    <div
                      className={`flex flex-wrap gap-4 mb-4 font-mono text-[11px] text-muted-foreground ${idx % 2 === 0 ? "lg:justify-end" : ""
                        }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>

                    <div className="h-px w-full bg-border mb-4" />

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 ${idx % 2 === 0 ? "lg:justify-end" : ""
                        }`}
                    >
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 border border-border font-mono text-[10px] text-muted-foreground tracking-wider uppercase hover:border-primary/40 hover:text-primary transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
