// Mensalistas do estacionamento

import { type Vehicle, mockVehicles } from "./vehicles"

export interface MonthlyCustomer {
  id: string
  name: string
  cpf: string
  email: string
  phone: string
  vehicles: Vehicle[]
  plan: "Básico" | "Premium" | "VIP"
  contractStartDate: Date
  contractEndDate: Date
  monthlyFee: number
  paymentDay: number
  status: "active" | "expiring" | "expired" | "suspended"
  spotReserved?: number
  observations?: string
}

const firstNames = [
  "João", "Maria", "José", "Ana", "Pedro", "Carla", "Paulo", "Juliana",
  "Carlos", "Fernanda", "Ricardo", "Patrícia", "Fernando", "Mariana",
  "Roberto", "Camila", "Marcos", "Amanda", "Antonio", "Beatriz",
  "Francisco", "Larissa", "Daniel", "Gabriela", "Rafael", "Letícia",
  "Lucas", "Isabela", "Gustavo", "Aline", "Felipe", "Natália",
  "Bruno", "Caroline", "Rodrigo", "Jéssica", "Diego", "Vanessa",
  "Thiago", "Bruna", "Henrique", "Raquel", "Vitor", "Adriana",
  "Márcio", "Simone", "Alexandre", "Tatiana", "Vinícius", "Priscila",
  "Anderson", "Renata", "Fabio", "Mônica", "Leandro", "Sandra",
  "Marcelo", "Cristina", "André", "Luciana", "Sérgio", "Daniela"
]

const lastNames = [
  "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira",
  "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro",
  "Martins", "Carvalho", "Almeida", "Lopes", "Soares", "Fernandes",
  "Vieira", "Barbosa", "Rocha", "Dias", "Nascimento", "Araújo",
  "Monteiro", "Cardoso", "Correia", "Teixeira", "Cavalcanti", "Ramos"
]

const generateCPF = (index: number): string => {
  const base = String(index + 10000000000).padStart(11, "0")
  return `${base.slice(0, 3)}.${base.slice(3, 6)}.${base.slice(6, 9)}-${base.slice(9, 11)}`
}

const generateEmail = (name: string): string => {
  const normalized = name.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, ".")

  const domains = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com.br", "uol.com.br", "terra.com.br"]
  return `${normalized}@${domains[Math.floor(Math.random() * domains.length)]}`
}

// Gerar 150 mensalistas
export const mockMonthlyCustomers: MonthlyCustomer[] = Array.from({ length: 150 }, (_, i) => {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const fullName = `${firstName} ${lastName}`

  const plans: MonthlyCustomer["plan"][] = ["Básico", "Premium", "VIP"]
  const plan = plans[Math.floor(Math.random() * plans.length)]

  // Valores mensais baseados no plano
  const fees = {
    "Básico": 180,
    "Premium": 280,
    "VIP": 450
  }

  const startDate = new Date()
  // Contratos iniciados nos últimos 12 meses
  startDate.setMonth(startDate.getMonth() - Math.floor(Math.random() * 12))

  const endDate = new Date(startDate)
  endDate.setMonth(endDate.getMonth() + 1)

  // Determinar status baseado na data de fim
  const now = new Date()
  const daysUntilExpiry = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  let status: MonthlyCustomer["status"]
  if (daysUntilExpiry < 0) {
    status = Math.random() > 0.7 ? "expired" : "suspended"
  } else if (daysUntilExpiry <= 7) {
    status = "expiring"
  } else {
    status = "active"
  }

  // Número de veículos (VIP pode ter até 3, Premium até 2, Básico 1)
  const maxVehicles = plan === "VIP" ? 3 : plan === "Premium" ? 2 : 1
  const numVehicles = 1 + Math.floor(Math.random() * maxVehicles)

  // Selecionar veículos aleatórios
  const customerVehicles: Vehicle[] = []
  const usedIndices = new Set<number>()

  for (let v = 0; v < numVehicles; v++) {
    let randomIndex
    do {
      randomIndex = Math.floor(Math.random() * mockVehicles.length)
    } while (usedIndices.has(randomIndex))

    usedIndices.add(randomIndex)
    customerVehicles.push(mockVehicles[randomIndex])
  }

  const observations = [
    "Cliente pontual no pagamento",
    "Prefere vaga coberta",
    "Solicitou vaga próxima ao elevador",
    "Vaga preferencial - pessoa com deficiência",
    "Cliente corporativo - empresa XYZ",
    "Renovação automática ativada",
    "",
    "",
    ""
  ]

  return {
    id: `MENS-${String(i + 1).padStart(4, "0")}`,
    name: fullName,
    cpf: generateCPF(i),
    email: generateEmail(fullName),
    phone: `(${10 + Math.floor(Math.random() * 90)}) ${90000 + Math.floor(Math.random() * 10000)}-${1000 + Math.floor(Math.random() * 9000)}`,
    vehicles: customerVehicles,
    plan,
    contractStartDate: startDate,
    contractEndDate: endDate,
    monthlyFee: fees[plan],
    paymentDay: 1 + Math.floor(Math.random() * 28),
    status,
    spotReserved: plan === "VIP" || plan === "Premium" ? 1 + Math.floor(Math.random() * 50) : undefined,
    observations: observations[Math.floor(Math.random() * observations.length)] || undefined
  }
})

// Filtros úteis
export const activeMonthlyCustomers = mockMonthlyCustomers.filter(c => c.status === "active")
export const expiringMonthlyCustomers = mockMonthlyCustomers.filter(c => c.status === "expiring")
export const expiredMonthlyCustomers = mockMonthlyCustomers.filter(c => c.status === "expired")
export const suspendedMonthlyCustomers = mockMonthlyCustomers.filter(c => c.status === "suspended")
