// Tipos de veículos e sessões de estacionamento

export type VehicleType = "Carro" | "Moto" | "SUV" | "Van" | "Caminhonete"

export interface Vehicle {
  id: string
  plate: string
  type: VehicleType
  brand: string
  model: string
  color: string
  ownerName?: string
  ownerPhone?: string
}

export interface ParkingSession {
  id: string
  vehicleId: string
  vehicle: Vehicle
  spotNumber: number
  entryTime: Date
  exitTime?: Date
  status: "active" | "completed"
  paymentStatus: "pending" | "paid"
  amount?: number
  paymentMethod?: "Dinheiro" | "Cartão de Crédito" | "Cartão de Débito" | "PIX"
  isMonthly: boolean
}

// Gerador de placas brasileiras realistas
const generatePlate = (index: number): string => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const l1 = letters[Math.floor(index / 676) % 26]
  const l2 = letters[Math.floor(index / 26) % 26]
  const l3 = letters[index % 26]
  const n1 = Math.floor(Math.random() * 10)
  const n2 = Math.floor(Math.random() * 10)
  const n3 = Math.floor(Math.random() * 10)
  const n4 = Math.floor(Math.random() * 10)

  // Formato antigo ou Mercosul
  if (Math.random() > 0.5) {
    return `${l1}${l2}${l3}-${n1}${n2}${n3}${n4}`
  } else {
    const l4 = letters[Math.floor(Math.random() * 26)]
    return `${l1}${l2}${l3}${n1}${l4}${n2}${n3}`
  }
}

const vehicleBrands = [
  "Toyota", "Volkswagen", "Chevrolet", "Fiat", "Honda",
  "Hyundai", "Ford", "Nissan", "Renault", "Jeep",
  "BMW", "Mercedes-Benz", "Audi", "Peugeot", "Citroën",
  "Mitsubishi", "Volvo", "Kia", "Suzuki", "Chery"
]

const carModels = [
  "Corolla", "Civic", "Onix", "HB20", "Gol", "Polo", "Argo", "Strada",
  "T-Cross", "Compass", "Renegade", "Kicks", "Duster", "Tracker",
  "Creta", "Tucson", "HR-V", "WR-V", "EcoSport", "Ka", "Fit",
  "City", "S10", "Hilux", "Ranger", "Toro", "Pulse", "Fastback"
]

const colors = [
  "Preto", "Branco", "Prata", "Cinza", "Vermelho", "Azul",
  "Verde", "Amarelo", "Marrom", "Bege", "Laranja"
]

const firstNames = [
  "João", "Maria", "José", "Ana", "Pedro", "Carla", "Paulo", "Juliana",
  "Carlos", "Fernanda", "Ricardo", "Patrícia", "Fernando", "Mariana",
  "Roberto", "Camila", "Marcos", "Amanda", "Antonio", "Beatriz",
  "Francisco", "Larissa", "Daniel", "Gabriela", "Rafael", "Letícia",
  "Lucas", "Isabela", "Gustavo", "Aline", "Felipe", "Natália",
  "Bruno", "Caroline", "Rodrigo", "Jéssica", "Diego", "Vanessa",
  "Thiago", "Bruna", "Henrique", "Raquel", "Vitor", "Adriana"
]

const lastNames = [
  "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira",
  "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro",
  "Martins", "Carvalho", "Almeida", "Lopes", "Soares", "Fernandes",
  "Vieira", "Barbosa", "Rocha", "Dias", "Nascimento", "Araújo",
  "Monteiro", "Cardoso", "Correia", "Teixeira", "Cavalcanti", "Ramos"
]

// Gerar 500 veículos
export const mockVehicles: Vehicle[] = Array.from({ length: 500 }, (_, i) => {
  const vehicleTypes: VehicleType[] = ["Carro", "Moto", "SUV", "Van", "Caminhonete"]
  const type = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)]

  return {
    id: `VEH-${String(i + 1).padStart(4, "0")}`,
    plate: generatePlate(i),
    type,
    brand: vehicleBrands[Math.floor(Math.random() * vehicleBrands.length)],
    model: carModels[Math.floor(Math.random() * carModels.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    ownerName: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
    ownerPhone: `(${10 + Math.floor(Math.random() * 90)}) ${90000 + Math.floor(Math.random() * 10000)}-${1000 + Math.floor(Math.random() * 9000)}`
  }
})

// Gerar 300 sessões de estacionamento (200 ativas, 100 concluídas)
export const mockParkingSessions: ParkingSession[] = Array.from({ length: 300 }, (_, i) => {
  const vehicle = mockVehicles[Math.floor(Math.random() * mockVehicles.length)]
  const isActive = i < 200
  const isMonthly = Math.random() > 0.7

  const entryTime = new Date()
  if (isActive) {
    // Sessões ativas: entrada entre 1 hora e 48 horas atrás
    entryTime.setHours(entryTime.getHours() - Math.floor(Math.random() * 48) - 1)
  } else {
    // Sessões concluídas: entrada nos últimos 30 dias
    entryTime.setDate(entryTime.getDate() - Math.floor(Math.random() * 30))
  }

  let exitTime: Date | undefined
  let amount: number | undefined
  let paymentMethod: ParkingSession["paymentMethod"] | undefined

  if (!isActive) {
    exitTime = new Date(entryTime)
    exitTime.setHours(exitTime.getHours() + 1 + Math.floor(Math.random() * 12))

    const hours = (exitTime.getTime() - entryTime.getTime()) / (1000 * 60 * 60)
    amount = isMonthly ? 0 : Math.ceil(hours) * (vehicle.type === "Moto" ? 5 : 8)

    const methods: ParkingSession["paymentMethod"][] = ["Dinheiro", "Cartão de Crédito", "Cartão de Débito", "PIX"]
    paymentMethod = isMonthly ? undefined : methods[Math.floor(Math.random() * methods.length)]
  }

  return {
    id: `SESS-${String(i + 1).padStart(4, "0")}`,
    vehicleId: vehicle.id,
    vehicle,
    spotNumber: 1 + Math.floor(Math.random() * 150),
    entryTime,
    exitTime,
    status: isActive ? "active" : "completed",
    paymentStatus: isMonthly ? "paid" : (isActive ? "pending" : "paid"),
    amount,
    paymentMethod,
    isMonthly
  }
})

// Apenas sessões ativas
export const activeVehicles = mockParkingSessions.filter(s => s.status === "active")

// Histórico de sessões concluídas
export const completedSessions = mockParkingSessions.filter(s => s.status === "completed")
