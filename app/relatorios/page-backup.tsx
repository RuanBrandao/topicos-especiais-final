"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function RelatoriosSimple() {
  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Relatórios - Teste</h1>
          <p className="text-muted-foreground">Versão simplificada para debug</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>ETL Analytics - Teste</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold">Distribuição de Pagamentos</h3>
                <p>Sessões Pagas: 33.3%</p>
                <p>Não Pagas/Contrato: 66.7%</p>
              </div>
              
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold">Tráfego por Hora</h3>
                <p>Média: 290k entradas por hora</p>
                <p>Operação: 24h contínuas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
