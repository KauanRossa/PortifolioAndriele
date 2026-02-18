export function Footer() {
  return (
    <footer className="relative border-t border-border py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 border border-primary/50 flex items-center justify-center">
              <span className="font-mono text-[10px] font-bold text-primary">
                AF
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              Andriele Soares / Arquitetura & Urbanismo
            </span>
          </div>

          {/* Technical info */}
          <div className="flex items-center gap-6">
            <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
              LAT -28.6775 / LNG -49.3697
            </span>
            <div className="h-3 w-px bg-border" />
            <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
              2025
            </span>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-6 pt-6 border-t border-border/50 text-center">
          <p className="font-mono text-[10px] text-muted-foreground tracking-wider">
            <a
              href="https://www.linkedin.com/in/kauan-paiano-rossa-845802269/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Desenvolvido por Kauan Paiano Rossa
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
