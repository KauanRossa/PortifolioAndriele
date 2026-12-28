import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Space_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const fonte = Space_Grotesk({ subsets: ["latin"], variable: "--fonte" })
const medidas = Space_Mono({ subsets: ["latin"], weight: "400", variable: "--fonte-medidas" })

const titulo = "Andriele Soares, Arquitetura e Urbanismo"
const descricao = "Projetos de Andriele Soares, estudante de Arquitetura e Urbanismo na Unesc, em Criciúma."

export const metadata: Metadata = {
  metadataBase: new URL("https://andrielesoaresmelo.vercel.app"),
  title: titulo,
  description: descricao,
  openGraph: {
    title: titulo,
    description: descricao,
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/projetos/coworking/capa.jpg", width: 1200, height: 630 }],
  },
}

export const viewport: Viewport = { themeColor: "#0d0b09", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fonte.variable} ${medidas.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
