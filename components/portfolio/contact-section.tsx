"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Instagram, Linkedin, ArrowUpRight } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "andrielsoaresmelo@email.com",
    href: "mailto:andrielsoaresmelo@email.com?subject=Contato%20via%20Curr%C3%ADculo&body=Ol%C3%A1%20Andriele%2C%20vim%20pelo%20seu%20curr%C3%ADculo%20e%20gostaria%20de%20conversar!",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "(48) 99658-2742",
    href: "https://wa.me/5548996582742?text=Ol%C3%A1%2C%20vim%20pelo%20seu%20curr%C3%ADculo%20e%20gostaria%20de%20conversar!",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Criciúma, SC - Brasil",
    href: "#",
  },
]

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/aa_andriele" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/andriele-soares-melo-ferreira-5641bb2bb/" },
]

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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
      id="contato"
      className="relative py-24 lg:py-32 bg-secondary/30"
    >
      <div className="absolute inset-0 blueprint-grid opacity-10" />

      {/* Section number */}
      <div className="absolute top-24 right-6 lg:right-12 font-mono text-[120px] lg:text-[200px] font-bold text-border/20 leading-none select-none pointer-events-none">
        05
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div
          className={`flex items-center gap-4 mb-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <h2 className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
            Contato
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Message */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
          >
            <h3 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
              Vamos construir
              <br />
              <span className="text-primary">algo juntos?</span>
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg">
              Estou aberta a novas oportunidades, colaborações e projetos. Se você tem
              uma ideia ou quer conversar sobre arquitetura, ficarei feliz em ouvir.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-4">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-4 p-4 border border-border hover:border-primary/40 transition-all duration-300"
                >
                  <div className="p-2 border border-border group-hover:border-primary/40 transition-colors">
                    <item.icon size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase block">
                      {item.label}
                    </span>
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-muted-foreground group-hover:text-primary transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Large CTA + Social */}
          <div
            className={`flex flex-col justify-between transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
          >
            {/* Architectural quote */}
            <div className="border border-border p-8 lg:p-10 mb-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 bg-primary" />
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
                  Filosofia
                </span>
              </div>
              <blockquote className="text-lg lg:text-xl text-foreground leading-relaxed italic">
                {'"A arquitetura é o jogo sábio, correto e magnífico dos volumes sob a luz."'}
              </blockquote>
              <div className="h-px w-full bg-border my-4" />
              <cite className="font-mono text-xs text-primary tracking-wider not-italic">
                Le Corbusier
              </cite>
            </div>

            {/* Social links */}
            <div>
              <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase block mb-4">
                Redes Sociais
              </span>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="group w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon
                      size={18}
                      className="text-muted-foreground group-hover:text-primary transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
