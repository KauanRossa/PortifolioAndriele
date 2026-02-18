"use client"

import { useEffect, useRef, useState } from "react"
import {
  Pen,
  Box,
  Layout,
  FileSpreadsheet,
  FileText,
  Lightbulb,
  Users,
  Clock,
  MessageSquare,
  Ruler,
} from "lucide-react"

interface Skill {
  name: string
  level: number // 0-100
  label: string
}

interface ToolCategory {
  title: string
  icon: React.ElementType
  tools: Skill[]
}

interface SoftSkill {
  icon: React.ElementType
  name: string
  description: string
}

const toolCategories: ToolCategory[] = [
  {
    title: "Desenho & Modelagem",
    icon: Pen,
    tools: [
      { name: "AutoCAD", level: 70, label: "Avançado" },
      { name: "SketchUp", level: 70, label: "Intermediário" },
      // { name: "Revit", level: 40, label: "Basico" },
      { name: "Desenho Técnico", level: 70, label: "Intermediário" },
    ],
  },
  //{
  //title: "Visualizacao",
  //icon: Box,
  //tools: [
  //{ name: "V-Ray / Render", level: 35, label: "Basico" },
  //{ name: "Photoshop", level: 45, label: "Intermediario" },
  //{ name: "Lumion", level: 30, label: "Basico" },
  //],
  //},
  {
    title: "Projetos & Gestão",
    icon: Layout,
    tools: [
      { name: "Volare (Licitações)", level: 70, label: "Intermediário" },
      { name: "Projeto Arquitetônico", level: 65, label: "Intermediário" },
      { name: "Proj. Hidrossanitário", level: 60, label: "Intermediário" },
    ],
  },
  {
    title: "Escritório",
    icon: FileSpreadsheet,
    tools: [
      { name: "Excel", level: 70, label: "Intermediário" },
      { name: "Word", level: 70, label: "Intermediário" },
      { name: "PowerPoint", level: 70, label: "Intermediário" },
    ],
  },
]

const softSkills: SoftSkill[] = [
  {
    icon: Lightbulb,
    name: "Criatividade",
    description: "Pensamento criativo para soluções espaciais e estéticas",
  },
  {
    icon: Users,
    name: "Trabalho em Equipe",
    description: "Colaboração eficiente em projetos multidisciplinares",
  },
  {
    icon: Clock,
    name: "Organização",
    description: "Gestão de tempo e priorização de tarefas",
  },
  {
    icon: MessageSquare,
    name: "Comunicação",
    description: "Clareza na apresentação de ideias e projetos",
  },
  {
    icon: Ruler,
    name: "Atenção ao Detalhe",
    description: "Precisão técnica em desenhos e especificações",
  },
  {
    icon: FileText,
    name: "Normas Técnicas",
    description: "Conhecimento de normas ABNT e regulamentações",
  },
]

function SkillBar({
  skill,
  isVisible,
  delay,
}: {
  skill: Skill
  isVisible: boolean
  delay: number
}) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-foreground font-medium">{skill.name}</span>
        <span className="font-mono text-[10px] text-primary tracking-widest uppercase">
          {skill.label}
        </span>
      </div>
      <div className="relative h-1.5 bg-border overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-primary transition-all ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : "0%",
            transitionDuration: "1200ms",
            transitionDelay: `${delay}ms`,
          }}
        />
        {/* Tick marks every 25% */}
        <div className="absolute inset-0 flex">
          {[25, 50, 75].map((tick) => (
            <div
              key={tick}
              className="absolute top-0 h-full w-px bg-background/40"
              style={{ left: `${tick}%` }}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between mt-1">
        <span className="font-mono text-[9px] text-muted-foreground/40">0%</span>
        <span
          className="font-mono text-[9px] text-primary/70 transition-opacity duration-500"
          style={{ opacity: isVisible ? 1 : 0, transitionDelay: `${delay + 800}ms` }}
        >
          {skill.level}%
        </span>
      </div>
    </div>
  )
}

export function SkillsSection() {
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
    <section
      ref={sectionRef}
      id="habilidades"
      className="relative py-24 lg:py-32"
    >
      {/* Section number */}
      <div className="absolute top-24 left-6 lg:left-12 font-mono text-[120px] lg:text-[200px] font-bold text-border/20 leading-none select-none pointer-events-none">
        03
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div
          className={`flex items-center gap-4 mb-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <h2 className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
            Habilidades & Ferramentas
          </h2>
        </div>

        <p
          className={`text-muted-foreground max-w-2xl mb-16 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
        >
          Ferramentas que domino e competências que venho desenvolvendo ao longo
          da minha formação técnica e acadêmica em arquitetura.
        </p>

        {/* Tool categories grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {toolCategories.map((category, catIdx) => (
            <div
              key={category.title}
              className={`border border-border bg-card p-6 lg:p-8 hover:border-primary/30 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
              style={{ transitionDelay: `${(catIdx + 1) * 150}ms` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 border border-border">
                  <category.icon size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase">
                    {category.tools.length} ferramentas
                  </span>
                </div>
                {/* Corner decoration */}
                <div className="ml-auto w-4 h-4 relative">
                  <div className="absolute top-0 right-0 w-full h-px bg-primary/40" />
                  <div className="absolute top-0 right-0 w-px h-full bg-primary/40" />
                </div>
              </div>

              <div className="h-px w-full bg-border mb-6" />

              {/* Skill bars */}
              <div className="flex flex-col gap-5">
                {category.tools.map((tool, toolIdx) => (
                  <SkillBar
                    key={tool.name}
                    skill={tool}
                    isVisible={isVisible}
                    delay={catIdx * 200 + toolIdx * 100}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div
          className={`transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 bg-primary" />
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              Competências Pessoais
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {softSkills.map((skill, idx) => (
              <div
                key={skill.name}
                className={`group border border-border p-5 flex flex-col items-center text-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                style={{ transitionDelay: `${700 + idx * 80}ms` }}
              >
                <div className="p-3 border border-border group-hover:border-primary/40 transition-colors mb-3">
                  <skill.icon
                    size={20}
                    className="text-muted-foreground group-hover:text-primary transition-colors"
                  />
                </div>
                <span className="text-sm font-semibold text-foreground mb-1">
                  {skill.name}
                </span>
                <span className="font-mono text-[9px] text-muted-foreground tracking-wider leading-relaxed">
                  {skill.description}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Download CV */}
        <div
          className={`mt-16 flex flex-col sm:flex-row items-center gap-6 p-8 border border-border bg-secondary/30 transition-all duration-700 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          <div className="flex-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-foreground mb-1">
              Baixe meu currículo completo
            </h4>
            <p className="font-mono text-[11px] text-muted-foreground tracking-wider">
              Todas as minhas experiências, habilidades e formação em um documento
            </p>
          </div>
          <a
            href="/AndrieleSoaresMelo.pdf"
            download
            className="group flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest hover:bg-primary/90 transition-colors shrink-0"
          >
            <FileText size={16} />
            <span>Download CV</span>
            <div className="w-4 h-4 relative ml-2">
              <div className="absolute bottom-0 left-0 w-full h-px bg-primary-foreground/40 group-hover:bg-primary-foreground transition-colors" />
              <div className="absolute bottom-0 right-0 w-px h-full bg-primary-foreground/40 group-hover:bg-primary-foreground transition-colors" />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
