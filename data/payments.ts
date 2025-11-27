// Pagamentos e transações

import { mockParkingSessions, completedSessions } from "./vehicles"
import { mockMonthlyCustomers } from "./monthly-customers"

export type PaymentMethod = "Dinheiro" | "Cartão de Crédito" | "Cartão de Débito" | "PIX" | "Boleto"
export type PaymentType = "Hourly" | "Monthly" | "Additional"

export interface Payment {
  id: string
  date: Date
  amount: number
  method: PaymentMethod
  type: PaymentType
  status: "completed" | "pending" | "cancelled" | "refunded"
  description: string
  customerName?: string
  vehiclePlate?: string
  sessionId?: string
  monthlyCustomerId?: string
  discount?: number
  tax?: number
  receiptNumber?: string
}

// Gerar pagamentos das sessões concluídas
const sessionPayments: Payment[] = completedSessions
  .filter(session => !session.isMonthly && session.amount)
  .map((session, i) => {
    const receiptBase = 100000 + i
    return {
      id: `PAY-H-${String(i + 1).padStart(5, "0")}`,
      date: session.exitTime || session.entryTime,
      amount: session.amount || 0,
      method: session.paymentMethod || "Dinheiro",
      type: "Hourly" as PaymentType,
      status: "completed" as const,
      description: `Pagamento por estacionamento - ${session.vehicle.plate}`,
      customerName: session.vehicle.ownerName,
      vehiclePlate: session.vehicle.plate,
      sessionId: session.id,
      receiptNumber: `REC-${receiptBase}`
    }
  })

// Gerar pagamentos mensais (últimos 6 meses)
const monthlyPayments: Payment[] = []
const now = new Date()

mockMonthlyCustomers.forEach((customer, customerIndex) => {
  // Gerar 6 meses de pagamentos para cada mensalista
  for (let monthsBack = 0; monthsBack < 6; monthsBack++) {
    const paymentDate = new Date(now)
    paymentDate.setMonth(paymentDate.getMonth() - monthsBack)
    paymentDate.setDate(customer.paymentDay)

    // Alguns pagamentos podem estar pendentes ou atrasados
    let status: Payment["status"] = "completed"
    if (monthsBack === 0 && customer.status === "expiring") {
      status = Math.random() > 0.5 ? "pending" : "completed"
    } else if (customer.status === "expired" || customer.status === "suspended") {
      if (monthsBack === 0) status = "pending"
    }

    const methods: PaymentMethod[] = ["Cartão de Crédito", "PIX", "Boleto", "Cartão de Débito"]
    const method = methods[Math.floor(Math.random() * methods.length)]

    const paymentId = `PAY-M-${String(customerIndex * 6 + monthsBack + 1).padStart(5, "0")}`
    const receiptNum = status === "completed" ? `REC-M-${200000 + customerIndex * 6 + monthsBack}` : undefined

    monthlyPayments.push({
      id: paymentId,
      date: paymentDate,
      amount: customer.monthlyFee,
      method,
      type: "Monthly",
      status,
      description: `Mensalidade ${customer.plan} - ${paymentDate.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}`,
      customerName: customer.name,
      vehiclePlate: customer.vehicles[0]?.plate,
      monthlyCustomerId: customer.id,
      receiptNumber: receiptNum
    })
  }
})

// Gerar alguns pagamentos adicionais (lavagem, troca de óleo, etc)
const additionalPayments: Payment[] = Array.from({ length: 80 }, (_, i) => {
  const services = [
    { name: "Lavagem Simples", price: 30 },
    { name: "Lavagem Completa", price: 60 },
    { name: "Polimento", price: 150 },
    { name: "Enceramento", price: 80 },
    { name: "Aspiração", price: 25 },
    { name: "Higienização Interna", price: 120 },
    { name: "Troca de Óleo", price: 180 },
  ]

  const service = services[Math.floor(Math.random() * services.length)]
  const paymentDate = new Date()
  paymentDate.setDate(paymentDate.getDate() - Math.floor(Math.random() * 90))

  const methods: PaymentMethod[] = ["Dinheiro", "Cartão de Crédito", "PIX", "Cartão de Débito"]
  const method = methods[Math.floor(Math.random() * methods.length)]

  // Alguns serviços têm desconto
  const hasDiscount = Math.random() > 0.8
  const discount = hasDiscount ? Math.floor(service.price * 0.1) : undefined

  return {
    id: `PAY-A-${String(i + 1).padStart(5, "0")}`,
    date: paymentDate,
    amount: service.price - (discount || 0),
    method,
    type: "Additional",
    status: "completed",
    description: service.name,
    discount,
    receiptNumber: `REC-A-${300000 + i}`
  }
})

// Combinar todos os pagamentos
export const mockPayments: Payment[] = [
  ...sessionPayments,
  ...monthlyPayments,
  ...additionalPayments
].sort((a, b) => b.date.getTime() - a.date.getTime()) // Ordenar por data decrescente

// Filtros úteis
export const pendingPayments = mockPayments.filter(p => p.status === "pending")
export const completedPayments = mockPayments.filter(p => p.status === "completed")
export const todayPayments = mockPayments.filter(p => {
  const today = new Date()
  return p.date.toDateString() === today.toDateString()
})

export const thisMonthPayments = mockPayments.filter(p => {
  const today = new Date()
  return p.date.getMonth() === today.getMonth() && p.date.getFullYear() === today.getFullYear()
})

// Estatísticas
export const paymentStats = {
  totalCompleted: completedPayments.reduce((sum, p) => sum + p.amount, 0),
  totalPending: pendingPayments.reduce((sum, p) => sum + p.amount, 0),
  todayTotal: todayPayments.reduce((sum, p) => sum + p.amount, 0),
  monthTotal: thisMonthPayments.filter(p => p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
  byMethod: {
    "Dinheiro": mockPayments.filter(p => p.method === "Dinheiro" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    "Cartão de Crédito": mockPayments.filter(p => p.method === "Cartão de Crédito" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    "Cartão de Débito": mockPayments.filter(p => p.method === "Cartão de Débito" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    "PIX": mockPayments.filter(p => p.method === "PIX" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    "Boleto": mockPayments.filter(p => p.method === "Boleto" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
  },
  byType: {
    "Hourly": mockPayments.filter(p => p.type === "Hourly" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    "Monthly": mockPayments.filter(p => p.type === "Monthly" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    "Additional": mockPayments.filter(p => p.type === "Additional" && p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
  }
}
