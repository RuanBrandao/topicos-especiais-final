"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CreditCard,
  Clock,
  Users,
  DollarSign,
  TrendingUp,
  Calendar,
  Receipt,
  Search,
  Filter,
} from "lucide-react"
import { mockPayments, pendingPayments, completedPayments, todayPayments, thisMonthPayments, paymentStats, type Payment, type PaymentMethod, type PaymentType } from "@/data/payments"

export default function SistemaPagamentos() {
  const [activeTab, setActiveTab] = useState("historico")
  const [searchTerm, setSearchTerm] = useState("")
  const [filtroStatus, setFiltroStatus] = useState<Payment["status"] | "todos">("todos")
  const [filtroTipo, setFiltroTipo] = useState<PaymentType | "todos">("todos")
  const [filtroMetodo, setFiltroMetodo] = useState<PaymentMethod | "todos">("todos")

  // Estatísticas
  const estatisticas = {
    receitaHoje: todayPayments.reduce((sum, p) => sum + p.amount, 0),
    receitaMes: paymentStats.monthTotal,
    pagamentosHoje: todayPayments.length,
    pendentes: pendingPayments.length,
    valorPendente: pendingPayments.reduce((sum, p) => sum + p.amount, 0),
  }

  const filteredPagamentos = mockPayments.filter((pagamento) => {
    const matchesSearch =
      pagamento.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pagamento.vehiclePlate?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pagamento.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filtroStatus === "todos" || pagamento.status === filtroStatus
    const matchesTipo = filtroTipo === "todos" || pagamento.type === filtroTipo
    const matchesMetodo = filtroMetodo === "todos" || pagamento.method === filtroMetodo

    return matchesSearch && matchesStatus && matchesTipo && matchesMetodo
  })

  const getStatusBadge = (status: Payment["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Pago</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pendente</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelado</Badge>
      case "refunded":
        return <Badge variant="outline" className="text-blue-600">Reembolsado</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getMetodoPagamentoBadge = (metodo: PaymentMethod) => {
    const badges = {
      "Dinheiro": <Badge variant="outline">💵 Dinheiro</Badge>,
      "Cartão de Crédito": <Badge variant="outline">💳 Crédito</Badge>,
      "Cartão de Débito": <Badge variant="outline">💳 Débito</Badge>,
      "PIX": <Badge variant="outline" className="text-green-600">📱 PIX</Badge>,
      "Boleto": <Badge variant="outline">📄 Boleto</Badge>,
    }
    return badges[metodo] || <Badge variant="outline">{metodo}</Badge>
  }

  const getTipoBadge = (tipo: PaymentType) => {
    switch (tipo) {
      case "Hourly":
        return (
          <Badge variant="default">
            <Clock className="h-3 w-3 mr-1" />
            Horista
          </Badge>
        )
      case "Monthly":
        return (
          <Badge variant="secondary">
            <Users className="h-3 w-3 mr-1" />
            Mensalista
          </Badge>
        )
      case "Additional":
        return <Badge variant="outline" className="text-purple-600">+ Adicional</Badge>
      default:
        return <Badge>{tipo}</Badge>
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Sistema de Pagamentos</h1>
          <p className="text-muted-foreground">Gerencie e visualize todos os pagamentos do estacionamento</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Receita Hoje</p>
                  <p className="text-xl font-bold text-green-600">
                    R$ {estatisticas.receitaHoje.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Receita do Mês</p>
                  <p className="text-xl font-bold text-blue-600">
                    R$ {estatisticas.receitaMes.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Receipt className="h-4 w-4 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Pagamentos Hoje</p>
                  <p className="text-xl font-bold text-purple-600">{estatisticas.pagamentosHoje}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-yellow-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Pendentes</p>
                  <p className="text-xl font-bold text-yellow-600">{estatisticas.pendentes}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-red-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Valor Pendente</p>
                  <p className="text-xl font-bold text-red-600">
                    R$ {estatisticas.valorPendente.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Distribuição por Método de Pagamento */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Método de Pagamento (Total Recebido)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Object.entries(paymentStats.byMethod).map(([method, value]) => (
                <div key={method} className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">{method}</div>
                  <div className="text-xl font-bold">R$ {value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Distribuição por Tipo */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Tipo de Pagamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="text-sm text-blue-700 dark:text-blue-300 mb-1">Horistas</div>
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  R$ {paymentStats.byType.Hourly.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg border border-purple-200 dark:border-purple-800">
                <div className="text-sm text-purple-700 dark:text-purple-300 mb-1">Mensalistas</div>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                  R$ {paymentStats.byType.Monthly.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                <div className="text-sm text-green-700 dark:text-green-300 mb-1">Serviços Adicionais</div>
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                  R$ {paymentStats.byType.Additional.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="historico">Histórico</TabsTrigger>
            <TabsTrigger value="pendentes">Pendentes ({estatisticas.pendentes})</TabsTrigger>
            <TabsTrigger value="hoje">Hoje ({estatisticas.pagamentosHoje})</TabsTrigger>
          </TabsList>

          {/* Tab: Histórico */}
          <TabsContent value="historico" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Histórico de Pagamentos</span>
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-normal text-muted-foreground">
                      {filteredPagamentos.length} resultados
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Filtros */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Buscar por cliente, placa ou ID..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-8"
                        />
                      </div>
                    </div>
                    <Select value={filtroStatus} onValueChange={(value) => setFiltroStatus(value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos os status</SelectItem>
                        <SelectItem value="completed">Pago</SelectItem>
                        <SelectItem value="pending">Pendente</SelectItem>
                        <SelectItem value="cancelled">Cancelado</SelectItem>
                        <SelectItem value="refunded">Reembolsado</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filtroTipo} onValueChange={(value) => setFiltroTipo(value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos os tipos</SelectItem>
                        <SelectItem value="Hourly">Horista</SelectItem>
                        <SelectItem value="Monthly">Mensalista</SelectItem>
                        <SelectItem value="Additional">Adicional</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filtroMetodo} onValueChange={(value) => setFiltroMetodo(value as any)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Método" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos os métodos</SelectItem>
                        <SelectItem value="Dinheiro">Dinheiro</SelectItem>
                        <SelectItem value="Cartão de Crédito">Cartão de Crédito</SelectItem>
                        <SelectItem value="Cartão de Débito">Cartão de Débito</SelectItem>
                        <SelectItem value="PIX">PIX</SelectItem>
                        <SelectItem value="Boleto">Boleto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Tabela */}
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>Data/Hora</TableHead>
                          <TableHead>Cliente</TableHead>
                          <TableHead>Descrição</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Valor</TableHead>
                          <TableHead>Método</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredPagamentos.slice(0, 100).map((pagamento) => (
                          <TableRow key={pagamento.id}>
                            <TableCell className="font-mono text-xs">{pagamento.id}</TableCell>
                            <TableCell>
                              <div className="text-sm">
                                <div className="font-medium">{pagamento.date.toLocaleDateString("pt-BR")}</div>
                                <div className="text-muted-foreground">{pagamento.date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">
                                <div className="font-medium">{pagamento.customerName || "—"}</div>
                                {pagamento.vehiclePlate && (
                                  <div className="font-mono text-xs text-muted-foreground">{pagamento.vehiclePlate}</div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="max-w-xs truncate text-sm">
                              {pagamento.description}
                            </TableCell>
                            <TableCell>{getTipoBadge(pagamento.type)}</TableCell>
                            <TableCell className="font-medium">
                              R$ {pagamento.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell>{getMetodoPagamentoBadge(pagamento.method)}</TableCell>
                            <TableCell>{getStatusBadge(pagamento.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    {filteredPagamentos.length > 100 && (
                      <div className="text-center py-4 text-sm text-muted-foreground">
                        Mostrando 100 de {filteredPagamentos.length} resultados. Use os filtros para refinar a busca.
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Pendentes */}
          <TabsContent value="pendentes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pagamentos Pendentes</CardTitle>
              </CardHeader>
              <CardContent>
                {pendingPayments.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">Nenhum pagamento pendente no momento.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Data</TableHead>
                          <TableHead>Cliente</TableHead>
                          <TableHead>Descrição</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Valor</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pendingPayments.map((pagamento) => (
                          <TableRow key={pagamento.id}>
                            <TableCell>{pagamento.date.toLocaleDateString("pt-BR")}</TableCell>
                            <TableCell className="font-medium">{pagamento.customerName || "—"}</TableCell>
                            <TableCell>{pagamento.description}</TableCell>
                            <TableCell>{getTipoBadge(pagamento.type)}</TableCell>
                            <TableCell className="font-medium">
                              R$ {pagamento.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell>{getStatusBadge(pagamento.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Hoje */}
          <TabsContent value="hoje" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pagamentos de Hoje</CardTitle>
              </CardHeader>
              <CardContent>
                {todayPayments.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">Nenhum pagamento registrado hoje.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Hora</TableHead>
                          <TableHead>Cliente</TableHead>
                          <TableHead>Descrição</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Valor</TableHead>
                          <TableHead>Método</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {todayPayments.map((pagamento) => (
                          <TableRow key={pagamento.id}>
                            <TableCell>{pagamento.date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</TableCell>
                            <TableCell className="font-medium">{pagamento.customerName || "—"}</TableCell>
                            <TableCell>{pagamento.description}</TableCell>
                            <TableCell>{getTipoBadge(pagamento.type)}</TableCell>
                            <TableCell className="font-medium text-green-600">
                              R$ {pagamento.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell>{getMetodoPagamentoBadge(pagamento.method)}</TableCell>
                            <TableCell>{getStatusBadge(pagamento.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
