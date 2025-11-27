"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { LogOut, Search, Clock, Users, Calculator, CheckCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { activeVehicles } from "@/data"

interface Veiculo {
  id: string
  placa: string
  tipo: "horista" | "mensalista"
  entrada: string
  tempoEstacionado: string
  valorAPagar?: number
  vaga: number
  modelo?: string
}

const calculateTimeParked = (entryTime: Date): string => {
  const now = new Date()
  const diff = now.getTime() - entryTime.getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  return `${hours}h ${minutes}min`
}

const calculateAmount = (entryTime: Date, vehicleType: string): number => {
  const now = new Date()
  const hours = Math.ceil((now.getTime() - entryTime.getTime()) / (1000 * 60 * 60))
  const pricePerHour = vehicleType === "Moto" ? 5 : 8
  const firstHourPrice = vehicleType === "Moto" ? 5 : 8

  if (hours <= 1) return firstHourPrice
  return firstHourPrice + (hours - 1) * pricePerHour
}

export default function SaidaVeiculos() {
  const [searchTerm, setSearchTerm] = useState("")
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Converter dados mockados para formato da interface
  const initialVehicles: Veiculo[] = activeVehicles.map(session => ({
    id: session.id,
    placa: session.vehicle.plate,
    tipo: session.isMonthly ? "mensalista" : "horista",
    entrada: session.entryTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    tempoEstacionado: calculateTimeParked(session.entryTime),
    valorAPagar: session.isMonthly ? 0 : calculateAmount(session.entryTime, session.vehicle.type),
    vaga: session.spotNumber,
    modelo: `${session.vehicle.brand} ${session.vehicle.model}`
  }))

  const [veiculos, setVeiculos] = useState<Veiculo[]>(initialVehicles)

  const filteredVeiculos = veiculos.filter((veiculo) => veiculo.placa.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleSaida = (veiculo: Veiculo) => {
    // Remover veículo da lista
    setVeiculos(veiculos.filter((v) => v.id !== veiculo.id))

    // Mostrar mensagem de sucesso
    const valorTexto =
      veiculo.tipo === "horista" ? ` - Valor: R$ ${veiculo.valorAPagar?.toFixed(2)}` : " - Mensalista (sem cobrança)"

    setMessage({
      type: "success",
      text: `Saída registrada para ${veiculo.placa}${valorTexto}`,
    })

    // Limpar mensagem após 5 segundos
    setTimeout(() => setMessage(null), 5000)
  }

  const totalHoristas = veiculos.filter((v) => v.tipo === "horista").length
  const totalMensalistas = veiculos.filter((v) => v.tipo === "mensalista").length
  const receitaPendente = veiculos
    .filter((v) => v.tipo === "horista")
    .reduce((total, v) => total + (v.valorAPagar || 0), 0)

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Saída de Veículos</h1>
          <p className="text-muted-foreground">Gerencie a saída dos veículos do estacionamento</p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <LogOut className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Veículos no Pátio</p>
                  <p className="text-xl font-bold">{veiculos.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Horistas</p>
                  <p className="text-xl font-bold text-blue-600">{totalHoristas}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Mensalistas</p>
                  <p className="text-xl font-bold text-purple-600">{totalMensalistas}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Calculator className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Receita Pendente</p>
                  <p className="text-xl font-bold text-green-600">R$ {receitaPendente.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mensagem de Sucesso */}
        {message && (
          <Alert className="border-green-500">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-700">{message.text}</AlertDescription>
          </Alert>
        )}

        {/* Busca */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5" />
              <span>Buscar Veículo</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-2">
              <Input
                placeholder="Digite a placa do veículo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1"
              />
              <Button variant="outline" onClick={() => setSearchTerm("")}>
                Limpar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Veículos */}
        <Card>
          <CardHeader>
            <CardTitle>Veículos no Estacionamento</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredVeiculos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {searchTerm ? "Nenhum veículo encontrado com essa placa." : "Nenhum veículo no estacionamento."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Placa</TableHead>
                      <TableHead>Modelo</TableHead>
                      <TableHead>Vaga</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Entrada</TableHead>
                      <TableHead>Tempo</TableHead>
                      <TableHead>Valor a Pagar</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVeiculos.map((veiculo) => (
                      <TableRow key={veiculo.id}>
                        <TableCell className="font-medium">{veiculo.placa}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{veiculo.modelo}</TableCell>
                        <TableCell>
                          <Badge variant="outline">#{veiculo.vaga}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={veiculo.tipo === "horista" ? "default" : "secondary"}>
                            {veiculo.tipo === "horista" ? (
                              <>
                                <Clock className="h-3 w-3 mr-1" />
                                Horista
                              </>
                            ) : (
                              <>
                                <Users className="h-3 w-3 mr-1" />
                                Mensalista
                              </>
                            )}
                          </Badge>
                        </TableCell>
                        <TableCell>{veiculo.entrada}</TableCell>
                        <TableCell className="font-mono text-sm">{veiculo.tempoEstacionado}</TableCell>
                        <TableCell>
                          {veiculo.tipo === "horista" ? (
                            <span className="font-medium text-green-600">R$ {veiculo.valorAPagar?.toFixed(2)}</span>
                          ) : (
                            <span className="text-muted-foreground">Mensalista</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            onClick={() => handleSaida(veiculo)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <LogOut className="h-4 w-4 mr-1" />
                            Registrar Saída
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
