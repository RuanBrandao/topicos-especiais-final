"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CarFront, CheckCircle, AlertCircle, Users, Clock } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function EntradaVeiculos() {
  const [placa, setPlaca] = useState("")
  const [tipoCliente, setTipoCliente] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Mock data - estatísticas atuais
  const stats = {
    vagasDisponiveis: 63,
    totalVagas: 150,
    horistasAtivos: 45,
    mensalistasAtivos: 42,
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    // Validação básica
    if (!placa || !tipoCliente) {
      setMessage({ type: "error", text: "Por favor, preencha todos os campos obrigatórios." })
      setIsLoading(false)
      return
    }

    // Validação de formato da placa (formato brasileiro)
    const placaRegex = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/
    if (!placaRegex.test(placa.toUpperCase().replace(/[^A-Z0-9]/g, ""))) {
      setMessage({ type: "error", text: "Formato de placa inválido. Use o formato ABC1234 ou ABC1D23." })
      setIsLoading(false)
      return
    }

    // Verificar disponibilidade de vagas
    if (stats.vagasDisponiveis <= 0) {
      setMessage({ type: "error", text: "Não há vagas disponíveis no momento." })
      setIsLoading(false)
      return
    }

    // Simular processamento
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simular sucesso
    setMessage({ type: "success", text: `Veículo ${placa.toUpperCase()} registrado com sucesso!` })
    setPlaca("")
    setTipoCliente("")
    setIsLoading(false)
  }

  const formatPlaca = (value: string) => {
    // Remove caracteres não alfanuméricos e converte para maiúsculo
    const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, "")

    // Aplica formatação ABC-1234 ou ABC-1D23
    if (cleaned.length <= 3) {
      return cleaned
    } else if (cleaned.length <= 7) {
      return cleaned.slice(0, 3) + "-" + cleaned.slice(3)
    } else {
      return cleaned.slice(0, 3) + "-" + cleaned.slice(3, 7)
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Entrada de Veículos</h1>
          <p className="text-muted-foreground">Registre a entrada de novos veículos no estacionamento</p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CarFront className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Vagas Disponíveis</p>
                  <p className="text-xl font-bold text-green-600">{stats.vagasDisponiveis}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CarFront className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Total de Vagas</p>
                  <p className="text-xl font-bold">{stats.totalVagas}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Horistas Ativos</p>
                  <p className="text-xl font-bold text-blue-600">{stats.horistasAtivos}</p>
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
                  <p className="text-xl font-bold text-purple-600">{stats.mensalistasAtivos}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formulário de Entrada */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CarFront className="h-5 w-5" />
              <span>Registrar Entrada</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="placa">Placa do Veículo *</Label>
                  <Input
                    id="placa"
                    type="text"
                    placeholder="ABC-1234"
                    value={placa}
                    onChange={(e) => setPlaca(formatPlaca(e.target.value))}
                    maxLength={8}
                    className="uppercase"
                  />
                  <p className="text-xs text-muted-foreground">Formato: ABC-1234 ou ABC-1D23</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo de Cliente *</Label>
                  <Select value={tipoCliente} onValueChange={setTipoCliente}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="horista">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-blue-600" />
                          <span>Horista</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="mensalista">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-purple-600" />
                          <span>Mensalista</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {message && (
                <Alert className={message.type === "error" ? "border-destructive" : "border-green-500"}>
                  {message.type === "error" ? (
                    <AlertCircle className="h-4 w-4 text-destructive" />
                  ) : (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                  <AlertDescription className={message.type === "error" ? "text-destructive" : "text-green-700"}>
                    {message.text}
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setPlaca("")
                    setTipoCliente("")
                    setMessage(null)
                  }}
                >
                  Limpar
                </Button>
                <Button type="submit" disabled={isLoading || stats.vagasDisponiveis <= 0}>
                  {isLoading ? "Processando..." : "Registrar Entrada"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Status de Disponibilidade */}
        <Card>
          <CardHeader>
            <CardTitle>Status de Disponibilidade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Badge
                  variant={
                    stats.vagasDisponiveis > 20 ? "secondary" : stats.vagasDisponiveis > 5 ? "default" : "destructive"
                  }
                >
                  {stats.vagasDisponiveis > 20 ? "Disponível" : stats.vagasDisponiveis > 5 ? "Limitado" : "Lotado"}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {stats.vagasDisponiveis} de {stats.totalVagas} vagas disponíveis
                </span>
              </div>
              <div className="w-32 bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{
                    width: `${((stats.totalVagas - stats.vagasDisponiveis) / stats.totalVagas) * 100}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
