"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Car, Users, Clock, CreditCard, TrendingUp, AlertTriangle, BarChart3, PieChart, DollarSign } from "lucide-react"
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { spotStats } from "@/data/spots"
import { activeMonthlyCustomers, expiringMonthlyCustomers } from "@/data/monthly-customers"
import { activeVehicles } from "@/data/vehicles"
import { paymentStats, todayPayments } from "@/data/payments"
import { monthlyRevenueData, weeklyOccupancyData, vehicleTypeDistribution, paymentMethodsData, peakHoursData } from "@/data/reports"

export default function Dashboard() {
  // Estatísticas calculadas com dados reais
  const stats = {
    totalSpots: spotStats.total,
    occupiedSpots: spotStats.occupied,
    availableSpots: spotStats.available,
    hourlyCustomers: activeVehicles.filter(v => !v.isMonthly).length,
    monthlyCustomers: activeMonthlyCustomers.length,
    todayRevenue: todayPayments.reduce((sum, p) => sum + p.amount, 0),
    monthlyRevenue: paymentStats.monthTotal,
    expiringContracts: expiringMonthlyCustomers.length,
  }

  const occupancyRate = spotStats.occupancyRate

  // Cores para gráficos
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444']

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Dashboard do Estacionamento</h1>
          <p className="text-muted-foreground">Visão geral das operações em tempo real</p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total de Vagas */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total de Vagas</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.totalSpots}</div>
              <p className="text-xs text-muted-foreground mt-1">Capacidade total do estacionamento</p>
            </CardContent>
          </Card>

          {/* Vagas Ocupadas */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Vagas Ocupadas</CardTitle>
              <Badge variant={occupancyRate > 80 ? "destructive" : "secondary"}>{occupancyRate}%</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.occupiedSpots}</div>
              <p className="text-xs text-muted-foreground mt-1">{stats.availableSpots} vagas disponíveis</p>
            </CardContent>
          </Card>

          {/* Clientes Horistas */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Horistas Ativos</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.hourlyCustomers}</div>
              <p className="text-xs text-muted-foreground mt-1">Clientes por hora no estacionamento</p>
            </CardContent>
          </Card>

          {/* Mensalistas */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Mensalistas</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.monthlyCustomers}</div>
              <p className="text-xs text-muted-foreground mt-1">Contratos mensais ativos</p>
            </CardContent>
          </Card>
        </div>

        {/* Revenue and Alerts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Receita do Dia */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Receita Hoje</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                R$ {stats.todayRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Faturamento do dia atual</p>
            </CardContent>
          </Card>

          {/* Receita Mensal */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Receita Mensal</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                R$ {stats.monthlyRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Faturamento do mês atual</p>
            </CardContent>
          </Card>

          {/* Alertas */}
          <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800 dark:text-orange-200">
                Contratos Vencendo
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{stats.expiringContracts}</div>
              <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">Contratos vencem nos próximos 7 dias</p>
            </CardContent>
          </Card>
        </div>

        {/* Gráfico de Receita Mensal (12 meses) - ANIMADO */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span>Receita Mensal - Últimos 12 Meses</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyRevenueData}>
                <defs>
                  <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) => `R$ ${value.toLocaleString("pt-BR")}`}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="receita"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorReceita)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráficos de Ocupação e Pagamentos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ocupação por Dia da Semana - ANIMADO */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span>Ocupação por Dia da Semana</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyOccupancyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="ocupacao" fill="#8b5cf6" animationDuration={1000} />
                  <Bar dataKey="meta" fill="#d1d5db" animationDuration={1000} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Distribuição de Veículos por Tipo - ANIMADO */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5 text-green-600" />
                <span>Distribuição de Veículos</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPie>
                  <Pie
                    data={vehicleTypeDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                    animationDuration={1000}
                  >
                    {vehicleTypeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPie>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Métodos de Pagamento - ANIMADO */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5 text-green-600" />
              <span>Métodos de Pagamento Mais Usados</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={paymentMethodsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="method" type="category" width={120} />
                <Tooltip
                  formatter={(value: number) => `R$ ${value.toLocaleString("pt-BR")}`}
                />
                <Legend />
                <Bar dataKey="amount" fill="#10b981" animationDuration={1200} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Horários de Pico - ANIMADO */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <span>Fluxo de Veículos por Hora (24h)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={peakHoursData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hora" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="entradas"
                  stroke="#10b981"
                  strokeWidth={2}
                  animationDuration={1500}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="saidas"
                  stroke="#ef4444"
                  strokeWidth={2}
                  animationDuration={1500}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Receita Detalhada por Tipo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Receita Horistas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                R$ {paymentStats.byType.Hourly.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                Pagamentos por hora
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-purple-800 dark:text-purple-200">
                Receita Mensalistas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                R$ {paymentStats.byType.Monthly.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">
                Mensalidades recebidas
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-green-800 dark:text-green-200">
                Serviços Adicionais
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                R$ {paymentStats.byType.Additional.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                Lavagens, polimento, etc.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">Status do Estacionamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.availableSpots}</div>
                <p className="text-sm text-muted-foreground">Vagas Livres</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.hourlyCustomers}</div>
                <p className="text-sm text-muted-foreground">Horistas</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.monthlyCustomers}</div>
                <p className="text-sm text-muted-foreground">Mensalistas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
