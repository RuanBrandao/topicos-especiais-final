// Exportação central de todos os dados mockados

// Veículos e Sessões
export * from "./vehicles"

// Mensalistas
export * from "./monthly-customers"

// Pagamentos
export * from "./payments"

// Preços e Tarifas
export * from "./pricing"

// Vagas
export * from "./spots"

// Resumo estatístico geral
export const dashboardStats = {
  // Vagas
  totalSpots: 150,
  occupiedSpots: 87,
  availableSpots: 63,

  // Clientes
  hourlyCustomers: 45,
  monthlyCustomers: 42,
  totalActiveCustomers: 87,

  // Receita
  todayRevenue: 2450.0,
  monthlyRevenue: 18750.0,
  yearlyRevenue: 215000.0,

  // Alertas
  expiringContracts: 5,
  maintenanceSpots: 4,
  pendingPayments: 8,

  // ETL Analytics
  paidSessionsPercentage: 33.3,
  unpaidContractPercentage: 66.7,
  avgHourlyEntries: 290000,
  peakHour: "14:00",

  // Tendências
  growthRate: 12.5, // Crescimento mensal em %
  customerRetention: 94.2, // Taxa de retenção em %
  averageStayHours: 3.5,
  averageTicketValue: 28.5,
}
