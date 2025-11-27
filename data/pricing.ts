// Tabela de preços e tarifas

export interface PriceRule {
  id: string
  vehicleType: "Carro" | "Moto" | "SUV" | "Van" | "Caminhonete"
  period: "Primeira Hora" | "Hora Adicional" | "Diária" | "Noturno" | "Fim de Semana"
  price: number
  description: string
  active: boolean
}

export interface MonthlyPlan {
  id: string
  name: "Básico" | "Premium" | "VIP"
  price: number
  benefits: string[]
  maxVehicles: number
  reservedSpot: boolean
  description: string
  popular?: boolean
}

export interface SpecialRate {
  id: string
  name: string
  description: string
  discountPercentage: number
  applicableTo: "Horistas" | "Mensalistas" | "Ambos"
  startDate?: Date
  endDate?: Date
  active: boolean
}

// Tabela de preços por hora
export const hourlyPricing: PriceRule[] = [
  {
    id: "PRICE-001",
    vehicleType: "Carro",
    period: "Primeira Hora",
    price: 8.00,
    description: "Primeira hora de estacionamento para carros",
    active: true
  },
  {
    id: "PRICE-002",
    vehicleType: "Carro",
    period: "Hora Adicional",
    price: 6.00,
    description: "Hora adicional para carros",
    active: true
  },
  {
    id: "PRICE-003",
    vehicleType: "Carro",
    period: "Diária",
    price: 45.00,
    description: "Diária (até 12 horas) para carros",
    active: true
  },
  {
    id: "PRICE-004",
    vehicleType: "Carro",
    period: "Noturno",
    price: 25.00,
    description: "Pernoite (18h às 8h) para carros",
    active: true
  },
  {
    id: "PRICE-005",
    vehicleType: "Carro",
    period: "Fim de Semana",
    price: 35.00,
    description: "Diária de fim de semana para carros",
    active: true
  },
  {
    id: "PRICE-006",
    vehicleType: "Moto",
    period: "Primeira Hora",
    price: 5.00,
    description: "Primeira hora de estacionamento para motos",
    active: true
  },
  {
    id: "PRICE-007",
    vehicleType: "Moto",
    period: "Hora Adicional",
    price: 4.00,
    description: "Hora adicional para motos",
    active: true
  },
  {
    id: "PRICE-008",
    vehicleType: "Moto",
    period: "Diária",
    price: 25.00,
    description: "Diária (até 12 horas) para motos",
    active: true
  },
  {
    id: "PRICE-009",
    vehicleType: "Moto",
    period: "Noturno",
    price: 15.00,
    description: "Pernoite (18h às 8h) para motos",
    active: true
  },
  {
    id: "PRICE-010",
    vehicleType: "Moto",
    period: "Fim de Semana",
    price: 20.00,
    description: "Diária de fim de semana para motos",
    active: true
  },
  {
    id: "PRICE-011",
    vehicleType: "SUV",
    period: "Primeira Hora",
    price: 10.00,
    description: "Primeira hora de estacionamento para SUVs",
    active: true
  },
  {
    id: "PRICE-012",
    vehicleType: "SUV",
    period: "Hora Adicional",
    price: 8.00,
    description: "Hora adicional para SUVs",
    active: true
  },
  {
    id: "PRICE-013",
    vehicleType: "SUV",
    period: "Diária",
    price: 55.00,
    description: "Diária (até 12 horas) para SUVs",
    active: true
  },
  {
    id: "PRICE-014",
    vehicleType: "Van",
    period: "Primeira Hora",
    price: 12.00,
    description: "Primeira hora de estacionamento para vans",
    active: true
  },
  {
    id: "PRICE-015",
    vehicleType: "Van",
    period: "Hora Adicional",
    price: 10.00,
    description: "Hora adicional para vans",
    active: true
  },
  {
    id: "PRICE-016",
    vehicleType: "Van",
    period: "Diária",
    price: 65.00,
    description: "Diária (até 12 horas) para vans",
    active: true
  },
  {
    id: "PRICE-017",
    vehicleType: "Caminhonete",
    period: "Primeira Hora",
    price: 10.00,
    description: "Primeira hora de estacionamento para caminhonetes",
    active: true
  },
  {
    id: "PRICE-018",
    vehicleType: "Caminhonete",
    period: "Hora Adicional",
    price: 8.00,
    description: "Hora adicional para caminhonetes",
    active: true
  },
  {
    id: "PRICE-019",
    vehicleType: "Caminhonete",
    period: "Diária",
    price: 55.00,
    description: "Diária (até 12 horas) para caminhonetes",
    active: true
  },
]

// Planos mensais
export const monthlyPlans: MonthlyPlan[] = [
  {
    id: "PLAN-001",
    name: "Básico",
    price: 180.00,
    maxVehicles: 1,
    reservedSpot: false,
    description: "Plano ideal para uso individual",
    benefits: [
      "1 veículo cadastrado",
      "Acesso 24/7",
      "Vaga rotativa (não reservada)",
      "Lavagem simples mensal grátis",
      "Suporte por email"
    ]
  },
  {
    id: "PLAN-002",
    name: "Premium",
    price: 280.00,
    maxVehicles: 2,
    reservedSpot: true,
    description: "Para quem precisa de mais comodidade",
    benefits: [
      "Até 2 veículos cadastrados",
      "Acesso 24/7",
      "Vaga reservada numerada",
      "2 lavagens simples mensais grátis",
      "Aspiração mensal grátis",
      "Suporte prioritário por WhatsApp",
      "10% desconto em serviços adicionais"
    ],
    popular: true
  },
  {
    id: "PLAN-003",
    name: "VIP",
    price: 450.00,
    maxVehicles: 3,
    reservedSpot: true,
    description: "Máximo conforto e exclusividade",
    benefits: [
      "Até 3 veículos cadastrados",
      "Acesso 24/7",
      "Vaga reservada coberta",
      "Vaga próxima ao elevador",
      "Lavagens ilimitadas",
      "Enceramento mensal grátis",
      "Higienização trimestral grátis",
      "Suporte VIP 24h por telefone",
      "20% desconto em serviços adicionais",
      "Carregador elétrico disponível"
    ]
  }
]

// Tarifas especiais e descontos
export const specialRates: SpecialRate[] = [
  {
    id: "SPECIAL-001",
    name: "Black Friday",
    description: "30% de desconto em novos contratos mensais",
    discountPercentage: 30,
    applicableTo: "Mensalistas",
    startDate: new Date("2024-11-20"),
    endDate: new Date("2024-11-30"),
    active: false
  },
  {
    id: "SPECIAL-002",
    name: "Indicação de Amigo",
    description: "15% de desconto no primeiro mês para indicações",
    discountPercentage: 15,
    applicableTo: "Mensalistas",
    active: true
  },
  {
    id: "SPECIAL-003",
    name: "Madrugada",
    description: "40% desconto para entradas entre 00h e 06h",
    discountPercentage: 40,
    applicableTo: "Horistas",
    active: true
  },
  {
    id: "SPECIAL-004",
    name: "Estudante",
    description: "20% desconto com carteirinha de estudante válida",
    discountPercentage: 20,
    applicableTo: "Ambos",
    active: true
  },
  {
    id: "SPECIAL-005",
    name: "Idoso",
    description: "25% desconto para maiores de 65 anos",
    discountPercentage: 25,
    applicableTo: "Ambos",
    active: true
  },
  {
    id: "SPECIAL-006",
    name: "Corporativo",
    description: "20% desconto para empresas com 5+ contratos",
    discountPercentage: 20,
    applicableTo: "Mensalistas",
    active: true
  },
  {
    id: "SPECIAL-007",
    name: "Aniversariante",
    description: "50% desconto no dia do aniversário",
    discountPercentage: 50,
    applicableTo: "Horistas",
    active: true
  },
  {
    id: "SPECIAL-008",
    name: "Fidelidade 12 meses",
    description: "10% desconto permanente após 12 meses de contrato",
    discountPercentage: 10,
    applicableTo: "Mensalistas",
    active: true
  },
  {
    id: "SPECIAL-009",
    name: "Veículo Elétrico",
    description: "15% desconto para veículos elétricos",
    discountPercentage: 15,
    applicableTo: "Ambos",
    active: true
  },
  {
    id: "SPECIAL-010",
    name: "Profissional da Saúde",
    description: "30% desconto para médicos e enfermeiros",
    discountPercentage: 30,
    applicableTo: "Mensalistas",
    active: true
  },
]

// Serviços adicionais
export interface AdditionalService {
  id: string
  name: string
  price: number
  duration: string
  description: string
  category: "Lavagem" | "Estética" | "Manutenção"
}

export const additionalServices: AdditionalService[] = [
  {
    id: "SRV-001",
    name: "Lavagem Simples",
    price: 30.00,
    duration: "20 min",
    description: "Lavagem externa com shampoo automotivo",
    category: "Lavagem"
  },
  {
    id: "SRV-002",
    name: "Lavagem Completa",
    price: 60.00,
    duration: "45 min",
    description: "Lavagem externa e interna completa",
    category: "Lavagem"
  },
  {
    id: "SRV-003",
    name: "Lavagem Premium",
    price: 95.00,
    duration: "60 min",
    description: "Lavagem completa + enceramento + hidratação de plásticos",
    category: "Lavagem"
  },
  {
    id: "SRV-004",
    name: "Aspiração",
    price: 25.00,
    duration: "15 min",
    description: "Aspiração completa do interior",
    category: "Lavagem"
  },
  {
    id: "SRV-005",
    name: "Polimento",
    price: 150.00,
    duration: "2 horas",
    description: "Polimento técnico para remover riscos leves",
    category: "Estética"
  },
  {
    id: "SRV-006",
    name: "Cristalização",
    price: 250.00,
    duration: "3 horas",
    description: "Tratamento de cristalização da pintura",
    category: "Estética"
  },
  {
    id: "SRV-007",
    name: "Enceramento",
    price: 80.00,
    duration: "40 min",
    description: "Aplicação de cera protetora",
    category: "Estética"
  },
  {
    id: "SRV-008",
    name: "Higienização Interna",
    price: 120.00,
    duration: "90 min",
    description: "Limpeza profunda com produtos especializados",
    category: "Lavagem"
  },
  {
    id: "SRV-009",
    name: "Higienização de Ar Condicionado",
    price: 90.00,
    duration: "30 min",
    description: "Limpeza e higienização do sistema de ar",
    category: "Manutenção"
  },
  {
    id: "SRV-010",
    name: "Troca de Óleo",
    price: 180.00,
    duration: "30 min",
    description: "Troca de óleo + filtro (óleo não incluso)",
    category: "Manutenção"
  },
  {
    id: "SRV-011",
    name: "Calibragem de Pneus",
    price: 15.00,
    duration: "10 min",
    description: "Calibragem dos 4 pneus + estepe",
    category: "Manutenção"
  },
  {
    id: "SRV-012",
    name: "Revisão de Fluidos",
    price: 35.00,
    duration: "20 min",
    description: "Verificação de água, óleo e fluido de freio",
    category: "Manutenção"
  },
]

// Histórico de alterações de preços
export interface PriceHistory {
  id: string
  priceRuleId: string
  oldPrice: number
  newPrice: number
  changeDate: Date
  reason: string
  changedBy: string
}

export const priceHistory: PriceHistory[] = [
  {
    id: "HIST-001",
    priceRuleId: "PRICE-001",
    oldPrice: 7.00,
    newPrice: 8.00,
    changeDate: new Date("2024-01-15"),
    reason: "Reajuste inflacionário",
    changedBy: "Admin"
  },
  {
    id: "HIST-002",
    priceRuleId: "PRICE-006",
    oldPrice: 4.50,
    newPrice: 5.00,
    changeDate: new Date("2024-01-15"),
    reason: "Reajuste inflacionário",
    changedBy: "Admin"
  },
  {
    id: "HIST-003",
    priceRuleId: "PLAN-002",
    oldPrice: 260.00,
    newPrice: 280.00,
    changeDate: new Date("2024-02-01"),
    reason: "Adequação ao mercado",
    changedBy: "Gerente"
  },
]
