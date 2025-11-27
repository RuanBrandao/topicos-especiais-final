"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Plus, Edit, RefreshCw, AlertTriangle, CheckCircle, Calendar, Car, Search } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { mockMonthlyCustomers, activeMonthlyCustomers, expiringMonthlyCustomers, expiredMonthlyCustomers, type MonthlyCustomer } from "@/data/monthly-customers"

export default function GestaoMensalistas() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<MonthlyCustomer["status"] | "all">("all")
  const [filterPlan, setFilterPlan] = useState<MonthlyCustomer["plan"] | "all">("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMensalista, setEditingMensalista] = useState<MonthlyCustomer | null>(null)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    placa: "",
    modelo: "",
    plano: "Básico" as MonthlyCustomer["plan"],
  })

  const [mensalistas] = useState<MonthlyCustomer[]>(mockMonthlyCustomers)

  // Filtrar mensalistas
  const filteredMensalistas = mensalistas.filter((mensalista) => {
    const matchesSearch =
      mensalista.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mensalista.cpf.includes(searchTerm) ||
      mensalista.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mensalista.vehicles.some(v => v.plate.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesStatus = filterStatus === "all" || mensalista.status === filterStatus
    const matchesPlan = filterPlan === "all" || mensalista.plan === filterPlan

    return matchesSearch && matchesStatus && matchesPlan
  })

  const stats = {
    total: mensalistas.length,
    ativos: activeMonthlyCustomers.length,
    vencendo: expiringMonthlyCustomers.length,
    vencidos: expiredMonthlyCustomers.length,
    receitaMensal: activeMonthlyCustomers.reduce((total, m) => total + m.monthlyFee, 0),
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.nome || !formData.cpf || !formData.email) {
      setMessage({ type: "error", text: "Por favor, preencha todos os campos obrigatórios." })
      return
    }

    setMessage({ type: "success", text: "Mensalista cadastrado com sucesso!" })
    resetForm()
    setTimeout(() => setMessage(null), 5000)
  }

  const resetForm = () => {
    setFormData({
      nome: "",
      cpf: "",
      email: "",
      telefone: "",
      placa: "",
      modelo: "",
      plano: "Básico",
    })
    setEditingMensalista(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (mensalista: MonthlyCustomer) => {
    setFormData({
      nome: mensalista.name,
      cpf: mensalista.cpf,
      email: mensalista.email,
      telefone: mensalista.phone,
      placa: mensalista.vehicles[0]?.plate || "",
      modelo: mensalista.vehicles[0] ? `${mensalista.vehicles[0].brand} ${mensalista.vehicles[0].model}` : "",
      plano: mensalista.plan,
    })
    setEditingMensalista(mensalista)
    setIsDialogOpen(true)
  }

  const handleRenovarContrato = (mensalista: MonthlyCustomer) => {
    const novaDataFim = new Date()
    novaDataFim.setMonth(novaDataFim.getMonth() + 1)

    setMessage({
      type: "success",
      text: `Contrato de ${mensalista.name} renovado até ${novaDataFim.toLocaleDateString("pt-BR")}`,
    })
    setTimeout(() => setMessage(null), 5000)
  }

  const getStatusBadge = (status: MonthlyCustomer["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ativo</Badge>
      case "expiring":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Vencendo</Badge>
      case "expired":
        return <Badge variant="destructive">Vencido</Badge>
      case "suspended":
        return <Badge variant="outline" className="text-gray-600">Suspenso</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPlanBadge = (plan: MonthlyCustomer["plan"]) => {
    switch (plan) {
      case "Básico":
        return <Badge variant="outline">Básico</Badge>
      case "Premium":
        return <Badge className="bg-blue-100 text-blue-800">Premium</Badge>
      case "VIP":
        return <Badge className="bg-purple-100 text-purple-800">VIP</Badge>
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Gestão de Mensalistas</h1>
            <p className="text-muted-foreground">Gerencie contratos e dados dos mensalistas</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => resetForm()}>
                <Plus className="h-4 w-4 mr-2" />
                Novo Mensalista
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingMensalista ? "Editar Mensalista" : "Cadastrar Novo Mensalista"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo *</Label>
                    <Input
                      id="nome"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Digite o nome completo"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cpf">CPF *</Label>
                    <Input
                      id="cpf"
                      value={formData.cpf}
                      onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@exemplo.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="placa">Placa do Veículo</Label>
                    <Input
                      id="placa"
                      value={formData.placa}
                      onChange={(e) => setFormData({ ...formData, placa: e.target.value.toUpperCase() })}
                      placeholder="ABC-1234"
                      maxLength={8}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="modelo">Modelo do Veículo</Label>
                    <Input
                      id="modelo"
                      value={formData.modelo}
                      onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
                      placeholder="Ex: Honda Civic"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="plano">Plano *</Label>
                    <Select
                      value={formData.plano}
                      onValueChange={(value) => setFormData({ ...formData, plano: value as MonthlyCustomer["plan"] })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Básico">Básico - R$ 180/mês</SelectItem>
                        <SelectItem value="Premium">Premium - R$ 280/mês</SelectItem>
                        <SelectItem value="VIP">VIP - R$ 450/mês</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancelar
                  </Button>
                  <Button type="submit">{editingMensalista ? "Atualizar" : "Cadastrar"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-xl font-bold">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Ativos</p>
                  <p className="text-xl font-bold text-green-600">{stats.ativos}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Vencendo</p>
                  <p className="text-xl font-bold text-yellow-600">{stats.vencendo}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-red-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Vencidos</p>
                  <p className="text-xl font-bold text-red-600">{stats.vencidos}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Receita Mensal</p>
                  <p className="text-xl font-bold text-purple-600">R$ {stats.receitaMensal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mensagem de Sucesso/Erro */}
        {message && (
          <Alert className={message.type === "error" ? "border-destructive" : "border-green-500"}>
            {message.type === "error" ? (
              <AlertTriangle className="h-4 w-4 text-destructive" />
            ) : (
              <CheckCircle className="h-4 w-4 text-green-600" />
            )}
            <AlertDescription className={message.type === "error" ? "text-destructive" : "text-green-700"}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}

        {/* Alertas de Contratos Vencendo */}
        {stats.vencendo > 0 && (
          <Alert className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800 dark:text-yellow-200">
              Atenção: {stats.vencendo} contrato(s) vencendo nos próximos 7 dias. Verifique a lista abaixo.
            </AlertDescription>
          </Alert>
        )}

        {/* Filtros e Busca */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5" />
              <span>Buscar e Filtrar</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Buscar</Label>
                <Input
                  placeholder="Nome, CPF, email ou placa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="active">Ativo</SelectItem>
                    <SelectItem value="expiring">Vencendo</SelectItem>
                    <SelectItem value="expired">Vencido</SelectItem>
                    <SelectItem value="suspended">Suspenso</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Plano</Label>
                <Select value={filterPlan} onValueChange={(value) => setFilterPlan(value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="Básico">Básico</SelectItem>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="VIP">VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Mensalistas */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Mensalistas ({filteredMensalistas.length} resultados)</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredMensalistas.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {searchTerm ? "Nenhum mensalista encontrado." : "Nenhum mensalista cadastrado."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>CPF</TableHead>
                      <TableHead>Contato</TableHead>
                      <TableHead>Veículos</TableHead>
                      <TableHead>Plano</TableHead>
                      <TableHead>Vencimento</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMensalistas.slice(0, 50).map((mensalista) => (
                      <TableRow key={mensalista.id}>
                        <TableCell className="font-medium">{mensalista.name}</TableCell>
                        <TableCell className="font-mono text-sm">{mensalista.cpf}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{mensalista.email}</div>
                            <div className="text-muted-foreground">{mensalista.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {mensalista.vehicles.map((vehicle, idx) => (
                            <div key={idx} className="text-sm">
                              <div className="font-mono">{vehicle.plate}</div>
                              <div className="text-muted-foreground">{vehicle.brand} {vehicle.model}</div>
                            </div>
                          ))}
                        </TableCell>
                        <TableCell>{getPlanBadge(mensalista.plan)}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {mensalista.contractEndDate.toLocaleDateString("pt-BR")}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(mensalista.status)}</TableCell>
                        <TableCell className="font-medium">R$ {mensalista.monthlyFee.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button size="sm" variant="outline" onClick={() => handleEdit(mensalista)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            {(mensalista.status === "expiring" || mensalista.status === "expired") && (
                              <Button
                                size="sm"
                                onClick={() => handleRenovarContrato(mensalista)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <RefreshCw className="h-4 w-4 mr-1" />
                                Renovar
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredMensalistas.length > 50 && (
                  <div className="text-center py-4 text-sm text-muted-foreground">
                    Mostrando 50 de {filteredMensalistas.length} resultados. Use os filtros para refinar a busca.
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
