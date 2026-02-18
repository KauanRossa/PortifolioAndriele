"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Download } from "lucide-react"

const projects = [
  {
    title: "Steel Frame",
    category: "Projeto Faculdade",
    description:
      "Projeto dentro de um terreno escolhido em aula, e tinha sistemas construtivos e o nosso foi steel frame.",
    image: "/images/steel-frame.jpg",
    year: "2025",
    pdfPath: "/pdfs/steel-frame.pdf",
    tags: ["Coworking", "Steel Frame", "Projeto Acadêmico"],
  },
  {
    title: "Trabalho de Conclusão de Curso",
    category: "Curso Técnico",
    description:
      "Desenvolvimento de planta baixa detalhada com especificações técnicas, cotas e nomenclatura seguindo normas ABNT.",
    image: "/images/tcc.jpg",
    year: "2024",
    pdfPath: "/pdfs/tcc.pdf",
    tags: ["Planta Baixa", "AutoCad", "TCC"],
  },
]

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="projetos" className="relative py-24 lg:py-32">
      {/* Section number */}
      <div className="absolute top-24 left-6 lg:left-12 font-mono text-[120px] lg:text-[200px] font-bold text-border/20 leading-none select-none pointer-events-none">
        04
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div
          className={`flex items-center gap-4 mb-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <h2 className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
            Projetos Acadêmicos
          </h2>
        </div>

        <p
          className={`text-muted-foreground max-w-2xl mb-16 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Uma seleção de trabalhos e projetos desenvolvidos durante a graduação
          em Arquitetura e Urbanismo, refletindo meu processo criativo e aprendizado.
        </p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`group relative border border-border hover:border-primary/40 transition-all duration-500 bg-card overflow-hidden ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${(idx + 1) * 150}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />

                {/* Overlay corner marks */}
                <div className="absolute top-4 left-4 w-6 h-6">
                  <div className="absolute top-0 left-0 w-full h-px bg-primary/70" />
                  <div className="absolute top-0 left-0 w-px h-full bg-primary/70" />
                </div>
                <div className="absolute bottom-4 right-4 w-6 h-6">
                  <div className="absolute bottom-0 right-0 w-full h-px bg-primary/70" />
                  <div className="absolute bottom-0 right-0 w-px h-full bg-primary/70" />
                </div>

                {/* Year badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-sm border border-border">
                  <span className="font-mono text-[10px] text-primary tracking-widest">
                    {project.year}
                  </span>
                </div>

                {/* Arrow on hover */}
                <div className="absolute bottom-4 left-4 w-10 h-10 border border-primary/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/50 backdrop-blur-sm">
                  <ArrowUpRight size={16} className="text-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category */}
                <span className="font-mono text-[10px] text-primary tracking-widest uppercase">
                  {project.category}
                </span>

                <h3 className="text-xl font-bold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="h-px w-full bg-border mb-4" />

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 border border-border font-mono text-[10px] text-muted-foreground tracking-wider uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.pdfPath}
                  download
                  className="mt-5 inline-flex items-center gap-2 border border-primary/40 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-primary hover:bg-primary/10 transition-colors"
                >
                  <Download size={14} />
                  Baixar PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
