// Dados para relatórios e analytics

import { mockPayments } from "./payments"
import { mockParkingSessions } from "./vehicles"
import { mockMonthlyCustomers } from "./monthly-customers"

// Dados de receita mensal (últimos 12 meses)
export const monthlyRevenueData = Array.from({ length: 12 }, (_, i) => {
  const date = new Date()
  date.setMonth(date.getMonth() - (11 - i))

  const month = date.toLocaleDateString("pt-BR", { month: "short" })

  // Receita base com sazonalidade
  const baseRevenue = 15000
  const seasonality = Math.sin((i / 12) * Math.PI * 2) * 3000
  const growth = i * 500 // Crescimento ao longo do tempo
  const revenue = baseRevenue + seasonality + growth + (Math.random() * 2000)

  return {
    month: month.charAt(0).toUpperCase() + month.slice(1),
    receita: Math.round(revenue),
    horistas: Math.round(revenue * 0.4),
    mensalistas: Math.round(revenue * 0.6),
    servicos: Math.round(revenue * 0.15)
  }
})

// Ocupação por dia da semana
export const weeklyOccupancyData = [
  { day: "Dom", ocupacao: 45, meta: 70 },
  { day: "Seg", ocupacao: 82, meta: 80 },
  { day: "Ter", ocupacao: 88, meta: 80 },
  { day: "Qua", ocupacao: 85, meta: 80 },
  { day: "Qui", ocupacao: 90, meta: 80 },
  { day: "Sex", ocupacao: 92, meta: 80 },
  { day: "Sáb", ocupacao: 65, meta: 70 },
]

// Distribuição de veículos por tipo
export const vehicleTypeDistribution = [
  { type: "Carros", count: 342, percentage: 68.4, color: "#3b82f6" },
  { type: "Motos", count: 89, percentage: 17.8, color: "#10b981" },
  { type: "SUVs", count: 45, percentage: 9.0, color: "#f59e0b" },
  { type: "Vans", count: 15, percentage: 3.0, color: "#8b5cf6" },
  { type: "Caminhonetes", count: 9, percentage: 1.8, color: "#ef4444" },
]

// Métodos de pagamento mais usados
export const paymentMethodsData = [
  { method: "PIX", count: 458, amount: 18540, percentage: 38.2 },
  { method: "Cartão de Crédito", count: 312, amount: 15680, percentage: 26.1 },
  { method: "Cartão de Débito", count: 245, amount: 9820, percentage: 20.5 },
  { method: "Dinheiro", count: 152, amount: 6080, percentage: 12.7 },
  { method: "Boleto", count: 30, amount: 1200, percentage: 2.5 },
]

// Horários de pico
export const peakHoursData = Array.from({ length: 24 }, (_, hour) => {
  let entradas = 10
  let saidas = 10

  // Picos de entrada
  if (hour >= 7 && hour <= 9) entradas = 45 + Math.random() * 10
  if (hour >= 11 && hour <= 13) entradas = 35 + Math.random() * 10
  if (hour >= 17 && hour <= 19) entradas = 40 + Math.random() * 10

  // Picos de saída
  if (hour >= 12 && hour <= 14) saidas = 35 + Math.random() * 10
  if (hour >= 17 && hour <= 20) saidas = 50 + Math.random() * 10
  if (hour >= 21 && hour <= 23) saidas = 25 + Math.random() * 5

  // Madrugada (baixo movimento)
  if (hour >= 0 && hour <= 6) {
    entradas = 2 + Math.random() * 3
    saidas = 2 + Math.random() * 3
  }

  return {
    hora: `${String(hour).padStart(2, "0")}:00`,
    entradas: Math.round(entradas),
    saidas: Math.round(saidas),
    saldo: Math.round(entradas - saidas)
  }
})

// Tempo médio de permanência por tipo de cliente
export const averageStayTimeData = [
  { type: "Horista", avgHours: 3.5, count: 245 },
  { type: "Mensalista", avgHours: 8.2, count: 142 },
  { type: "Eventual", avgHours: 1.8, count: 89 },
]

// Taxa de ocupação por andar
export const floorOccupancyData = [
  { floor: "Subsolo", total: 20, ocupadas: 12, taxa: 60 },
  { floor: "Térreo", total: 35, ocupadas: 31, taxa: 88.6 },
  { floor: "1º Andar", total: 35, ocupadas: 28, taxa: 80 },
  { floor: "2º Andar", total: 30, ocupadas: 18, taxa: 60 },
  { floor: "3º Andar", total: 30, ocupadas: 15, taxa: 50 },
]

// Clientes mais frequentes (top 20)
export const topCustomers = Array.from({ length: 20 }, (_, i) => {
  const names = [
    "João Silva", "Maria Santos", "Carlos Oliveira", "Ana Souza", "Pedro Rodrigues",
    "Juliana Ferreira", "Ricardo Alves", "Fernanda Lima", "Paulo Costa", "Mariana Gomes",
    "Roberto Pereira", "Camila Ribeiro", "Marcos Martins", "Amanda Carvalho", "Antonio Almeida",
    "Beatriz Lopes", "Francisco Soares", "Larissa Fernandes", "Daniel Vieira", "Gabriela Barbosa"
  ]

  const visits = 85 - (i * 3) - Math.floor(Math.random() * 5)
  const totalSpent = visits * (25 + Math.random() * 30)

  return {
    rank: i + 1,
    name: names[i],
    visits,
    totalSpent: Math.round(totalSpent),
    avgTicket: Math.round(totalSpent / visits),
    lastVisit: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
  }
})

// Comparativo mensal (mês atual vs anterior)
const currentMonth = new Date().getMonth()
const lastMonth = currentMonth - 1

export const monthlyComparison = {
  revenue: {
    current: 18750,
    previous: 17200,
    change: 9.0,
    trend: "up" as const
  },
  customers: {
    current: 1247,
    previous: 1189,
    change: 4.9,
    trend: "up" as const
  },
  avgTicket: {
    current: 28.50,
    previous: 26.80,
    change: 6.3,
    trend: "up" as const
  },
  occupancy: {
    current: 78.5,
    previous: 74.2,
    change: 5.8,
    trend: "up" as const
  }
}

// Eventos e incidentes
export interface Incident {
  id: string
  date: Date
  type: "Dano" | "Furto" | "Acidente" | "Reclamação" | "Manutenção" | "Outro"
  severity: "Baixa" | "Média" | "Alta"
  description: string
  spot?: number
  resolved: boolean
}

export const recentIncidents: Incident[] = [
  {
    id: "INC-001",
    date: new Date("2024-11-20"),
    type: "Dano",
    severity: "Média",
    description: "Arranhão em veículo estacionado - vaga 45",
    spot: 45,
    resolved: true
  },
  {
    id: "INC-002",
    date: new Date("2024-11-18"),
    type: "Manutenção",
    severity: "Baixa",
    description: "Lâmpada queimada no 3º andar",
    resolved: true
  },
  {
    id: "INC-003",
    date: new Date("2024-11-15"),
    type: "Reclamação",
    severity: "Baixa",
    description: "Cliente insatisfeito com tempo de atendimento",
    resolved: true
  },
  {
    id: "INC-004",
    date: new Date("2024-11-12"),
    type: "Acidente",
    severity: "Alta",
    description: "Colisão leve entre dois veículos na entrada",
    resolved: true
  },
  {
    id: "INC-005",
    date: new Date("2024-11-10"),
    type: "Manutenção",
    severity: "Média",
    description: "Infiltração de água no subsolo",
    resolved: false
  },
]

// Projeções futuras (próximos 6 meses)
export const revenueProjections = Array.from({ length: 6 }, (_, i) => {
  const date = new Date()
  date.setMonth(date.getMonth() + i + 1)

  const month = date.toLocaleDateString("pt-BR", { month: "short" })
  const baseRevenue = 18750
  const growth = i * 600
  const seasonality = Math.sin(((date.getMonth()) / 12) * Math.PI * 2) * 2000

  const conservative = Math.round(baseRevenue + growth * 0.7 + seasonality * 0.5)
  const realistic = Math.round(baseRevenue + growth + seasonality)
  const optimistic = Math.round(baseRevenue + growth * 1.3 + seasonality * 1.2)

  return {
    month: month.charAt(0).toUpperCase() + month.slice(1),
    conservative,
    realistic,
    optimistic
  }
})

// KPIs principais
export const keyPerformanceIndicators = {
  nps: 8.5, // Net Promoter Score
  customerSatisfaction: 92, // %
  employeeEfficiency: 87, // %
  systemUptime: 99.8, // %
  averageResponseTime: 2.3, // minutos
  ticketResolutionRate: 94, // %
  renewalRate: 88, // % de mensalistas que renovam
  conversionRate: 12, // % de horistas que viram mensalistas
}
