"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Car, Users, Clock, MapPin, AlertTriangle, CheckCircle, Search, Filter } from "lucide-react"
import { parkingSpots, availableSpots, occupiedSpots, reservedSpots, maintenanceSpots, spotStats, type SpotStatus, type SpotFloor, type SpotType } from "@/data/spots"

export default function ConsultaVagas() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<SpotStatus | "Todos">("Todos")
  const [filterFloor, setFilterFloor] = useState<SpotFloor | "Todos">("Todos")
  const [filterType, setFilterType] = useState<SpotType | "Todos">("Todos")

  // Filtrar vagas
  const filteredSpots = parkingSpots.filter(spot => {
    const matchesSearch = searchTerm === "" ||
                         spot.number.toString().includes(searchTerm) ||
                         spot.currentVehiclePlate?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "Todos" || spot.status === filterStatus
    const matchesFloor = filterFloor === "Todos" || spot.floor === filterFloor
    const matchesType = filterType === "Todos" || spot.type === filterType

    return matchesSearch && matchesStatus && matchesFloor && matchesType
  })

  const ocupacaoPercentual = spotStats.occupancyRate

  const getStatusColor = (ocupacao: number) => {
    if (ocupacao >= 90) return "text-red-600"
    if (ocupacao >= 70) return "text-yellow-600"
    return "text-green-600"
  }

  const getStatusBadge = (ocupacao: number) => {
    if (ocupacao >= 90) return <Badge variant="destructive">Lotado</Badge>
    if (ocupacao >= 70) return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Limitado</Badge>
    return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Disponível</Badge>
  }

  const getSpotStatusBadge = (status: SpotStatus) => {
    switch (status) {
      case "Disponível":
        return <Badge className="bg-green-100 text-green-800">Disponível</Badge>
      case "Ocupada":
        return <Badge variant="destructive">Ocupada</Badge>
      case "Reservada":
        return <Badge className="bg-blue-100 text-blue-800">Reservada</Badge>
      case "Manutenção":
        return <Badge className="bg-yellow-100 text-yellow-800">Manutenção</Badge>
      case "Bloqueada":
        return <Badge variant="outline" className="text-gray-600">Bloqueada</Badge>
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Consulta de Vagas</h1>
          <p className="text-muted-foreground">Visualize a disponibilidade de vagas em tempo real</p>
        </div>

        {/* Status Geral */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Total de Vagas</p>
                  <p className="text-2xl font-bold">{spotStats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Vagas Livres</p>
                  <p className="text-2xl font-bold text-green-600">{spotStats.available}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-red-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Ocupadas</p>
                  <p className="text-2xl font-bold text-red-600">{spotStats.occupied}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Reservadas</p>
                  <p className="text-2xl font-bold text-blue-600">{spotStats.reserved}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Ocupação</p>
                  <p className={`text-2xl font-bold ${getStatusColor(ocupacaoPercentual)}`}>{ocupacaoPercentual}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Indicador Visual de Ocupação */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Status de Ocupação Geral</span>
              {getStatusBadge(ocupacaoPercentual)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={ocupacaoPercentual} className="h-4" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>0 vagas</span>
                <span>
                  {spotStats.occupied} de {spotStats.total} vagas ocupadas
                </span>
                <span>{spotStats.total} vagas</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Distribuição por Andar */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Andar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {Object.entries(spotStats.byFloor).map(([floor, stats]) => {
                const ocupacao = Math.round((stats.occupied / stats.total) * 100)
                return (
                  <div key={floor} className="p-4 border rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-sm">{floor}</h3>
                      {getStatusBadge(ocupacao)}
                    </div>

                    <div className="space-y-2">
                      <Progress value={ocupacao} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{stats.available} livres</span>
                        <span>{ocupacao}%</span>
                      </div>
                    </div>

                    <div className="text-center pt-2 border-t">
                      <div className="text-xl font-bold">{stats.available}</div>
                      <p className="text-xs text-muted-foreground">disponíveis</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Vagas por Tipo */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Regular</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{spotStats.byType.Regular}</div>
              <p className="text-xs text-muted-foreground mt-1">vagas livres</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Coberta</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{spotStats.byType.Coberta}</div>
              <p className="text-xs text-muted-foreground mt-1">vagas livres</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Preferencial</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{spotStats.byType.Preferencial}</div>
              <p className="text-xs text-muted-foreground mt-1">vagas livres</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Elétrica</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{spotStats.byType.Elétrica}</div>
              <p className="text-xs text-muted-foreground mt-1">vagas livres</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Moto</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{spotStats.byType.Moto}</div>
              <p className="text-xs text-muted-foreground mt-1">vagas livres</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtros e Busca */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Filtros e Busca</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Buscar</label>
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Nº vaga ou placa..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as SpotStatus | "Todos")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Todos">Todos</SelectItem>
                    <SelectItem value="Disponível">Disponível</SelectItem>
                    <SelectItem value="Ocupada">Ocupada</SelectItem>
                    <SelectItem value="Reservada">Reservada</SelectItem>
                    <SelectItem value="Manutenção">Manutenção</SelectItem>
                    <SelectItem value="Bloqueada">Bloqueada</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Andar</label>
                <Select value={filterFloor} onValueChange={(value) => setFilterFloor(value as SpotFloor | "Todos")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Todos">Todos</SelectItem>
                    <SelectItem value="Subsolo">Subsolo</SelectItem>
                    <SelectItem value="Térreo">Térreo</SelectItem>
                    <SelectItem value="1º Andar">1º Andar</SelectItem>
                    <SelectItem value="2º Andar">2º Andar</SelectItem>
                    <SelectItem value="3º Andar">3º Andar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Tipo</label>
                <Select value={filterType} onValueChange={(value) => setFilterType(value as SpotType | "Todos")}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Todos">Todos</SelectItem>
                    <SelectItem value="Regular">Regular</SelectItem>
                    <SelectItem value="Coberta">Coberta</SelectItem>
                    <SelectItem value="Preferencial">Preferencial</SelectItem>
                    <SelectItem value="Elétrica">Elétrica</SelectItem>
                    <SelectItem value="Moto">Moto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista Detalhada de Vagas */}
        <Card>
          <CardHeader>
            <CardTitle>Detalhamento de Vagas ({filteredSpots.length} resultados)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vaga</TableHead>
                    <TableHead>Andar</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Dimensões</TableHead>
                    <TableHead>Veículo</TableHead>
                    <TableHead>Observações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSpots.slice(0, 50).map((spot) => (
                    <TableRow key={spot.id}>
                      <TableCell className="font-bold">#{spot.number}</TableCell>
                      <TableCell>{spot.floor}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{spot.type}</Badge>
                      </TableCell>
                      <TableCell>{getSpotStatusBadge(spot.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {spot.dimensions.width}m × {spot.dimensions.length}m
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {spot.currentVehiclePlate || "-"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                        {spot.notes || spot.features.join(", ")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredSpots.length > 50 && (
                <div className="text-center py-4 text-sm text-muted-foreground">
                  Mostrando 50 de {filteredSpots.length} resultados. Use os filtros para refinar a busca.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Legenda */}
        <Card>
          <CardHeader>
            <CardTitle>Legenda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Disponível</Badge>
                <span>Menos de 70% de ocupação</span>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Limitado</Badge>
                <span>Entre 70% e 90% de ocupação</span>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="destructive">Lotado</Badge>
                <span>Mais de 90% de ocupação</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
