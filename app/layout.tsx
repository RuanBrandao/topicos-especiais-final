import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Sidebar } from "@/components/sidebar"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sistema de Estacionamento",
  description: "Sistema de controle de vagas de estacionamento",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div className="flex h-screen bg-background">
          <Suspense fallback={<div>Loading...</div>}>
            <Sidebar />
            <main className="flex-1 lg:ml-64 overflow-auto">{children}</main>
          </Suspense>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
