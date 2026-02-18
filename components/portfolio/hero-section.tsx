"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-architecture.jpg"
          alt="Fachada arquitetônica moderna"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-30" />

      {/* Corner decorations */}
      <div className="absolute top-24 left-6 lg:left-12">
        <div className="w-16 h-16 border-t border-l border-primary/40" />
      </div>
      <div className="absolute top-24 right-6 lg:right-12">
        <div className="w-16 h-16 border-t border-r border-primary/40" />
      </div>
      <div className="absolute bottom-12 left-6 lg:left-12">
        <div className="w-16 h-16 border-b border-l border-primary/40" />
      </div>
      <div className="absolute bottom-12 right-6 lg:right-12">
        <div className="w-16 h-16 border-b border-r border-primary/40" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 max-w-5xl mx-auto transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        {/* Technical label */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-primary/50" />
          <span className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
            Portfólio
          </span>
          <div className="h-px w-12 bg-primary/50" />
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-none mb-4 text-balance text-foreground">
          Andriele
          <br />
          <span className="text-primary">Soares</span>
        </h1>

        {/* Subtitle */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-20 bg-border" />
          <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-muted-foreground">
            Arquitetura & Urbanismo
          </p>
          <div className="h-px w-20 bg-border" />
        </div>

        {/* Location tag */}
        <div className="mt-6 inline-flex items-center gap-2 border border-border/50 px-4 py-2">
          <div className="w-1.5 h-1.5 bg-primary" />
          <span className="font-mono text-xs text-muted-foreground tracking-wider">
            {"Criciúma, SC  /  14.04.2006"}
          </span>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
            Scroll
          </span>
          <ArrowDown size={16} className="text-primary" />
        </div>
      </div>

      {/* Side labels */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:block">
        <span className="font-mono text-[10px] text-muted-foreground tracking-widest -rotate-90 inline-block origin-center whitespace-nowrap">
          ANDRIELE SOARES MELO FERREIRA
        </span>
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block">
        <span className="font-mono text-[10px] text-muted-foreground tracking-widest rotate-90 inline-block origin-center whitespace-nowrap">
          CONSTRUTORA NUNES / 2025
        </span>
      </div>
    </section>
  )
}
