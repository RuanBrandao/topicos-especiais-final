// Vagas do estacionamento

import { activeVehicles } from "./vehicles"
import { activeMonthlyCustomers } from "./monthly-customers"

export type SpotType = "Regular" | "Coberta" | "Preferencial" | "Elétrica" | "Moto"
export type SpotStatus = "Disponível" | "Ocupada" | "Reservada" | "Manutenção" | "Bloqueada"
export type SpotFloor = "Térreo" | "1º Andar" | "2º Andar" | "3º Andar" | "Subsolo"

export interface ParkingSpot {
  id: string
  number: number
  floor: SpotFloor
  type: SpotType
  status: SpotStatus
  dimensions: {
    width: number
    length: number
  }
  features: string[]
  monthlyCustomerId?: string
  currentVehiclePlate?: string
  occupiedSince?: Date
  notes?: string
}

// Gerar 150 vagas distribuídas por andares
const generateSpots = (): ParkingSpot[] => {
  const spots: ParkingSpot[] = []
  const floors: SpotFloor[] = ["Subsolo", "Térreo", "1º Andar", "2º Andar", "3º Andar"]

  // Distribuição de vagas por andar
  const spotsPerFloor = {
    "Subsolo": 20,
    "Térreo": 35,
    "1º Andar": 35,
    "2º Andar": 30,
    "3º Andar": 30
  }

  let spotCounter = 1

  floors.forEach((floor) => {
    const totalSpotsInFloor = spotsPerFloor[floor]

    for (let i = 0; i < totalSpotsInFloor; i++) {
      const spotNumber = spotCounter++

      // Determinar tipo de vaga
      let type: SpotType = "Regular"
      const features: string[] = []

      // Vagas preferenciais (5% do total)
      if (spotNumber % 20 === 1) {
        type = "Preferencial"
        features.push("Sinalização especial", "Mais larga")
      }
      // Vagas cobertas (andares superiores)
      else if (floor === "2º Andar" || floor === "3º Andar") {
        type = "Coberta"
        features.push("Proteção contra chuva", "Teto")
      }
      // Vagas elétricas (algumas no térreo e 1º andar)
      else if ((floor === "Térreo" || floor === "1º Andar") && spotNumber % 15 === 0) {
        type = "Elétrica"
        features.push("Carregador elétrico", "Tomada 220V")
      }
      // Vagas para motos (algumas no subsolo)
      else if (floor === "Subsolo" && i < 5) {
        type = "Moto"
        features.push("Suporte para motos", "Compacta")
      }

      // Características adicionais baseadas na localização
      if (spotNumber % 10 === 0) {
        features.push("Próximo ao elevador")
      }
      if (floor === "Térreo" && i < 10) {
        features.push("Acesso rápido")
      }
      if (type === "Coberta") {
        features.push("Iluminação LED")
      }

      // Dimensões baseadas no tipo
      const dimensions = type === "Moto"
        ? { width: 1.2, length: 2.5 }
        : type === "Preferencial"
        ? { width: 3.5, length: 5.5 }
        : { width: 2.5, length: 5.0 }

      spots.push({
        id: `SPOT-${String(spotNumber).padStart(3, "0")}`,
        number: spotNumber,
        floor,
        type,
        status: "Disponível", // Será atualizado depois
        dimensions,
        features: features.length > 0 ? features : ["Padrão"]
      })
    }
  })

  return spots
}

export const parkingSpots = generateSpots()

// Atualizar status das vagas com base nos veículos e mensalistas
const updateSpotStatuses = () => {
  // Algumas vagas em manutenção (2%)
  const maintenanceSpots = [15, 47, 89, 123]
  maintenanceSpots.forEach(num => {
    const spot = parkingSpots.find(s => s.number === num)
    if (spot) {
      spot.status = "Manutenção"
      spot.notes = "Aguardando pintura de sinalização"
    }
  })

  // Algumas vagas bloqueadas (1%)
  const blockedSpots = [23, 98]
  blockedSpots.forEach(num => {
    const spot = parkingSpots.find(s => s.number === num)
    if (spot) {
      spot.status = "Bloqueada"
      spot.notes = "Área temporariamente interditada"
    }
  })

  // Reservar vagas para mensalistas VIP e Premium
  activeMonthlyCustomers
    .filter(c => c.spotReserved)
    .forEach(customer => {
      const spot = parkingSpots.find(s => s.number === customer.spotReserved)
      if (spot) {
        spot.status = "Reservada"
        spot.monthlyCustomerId = customer.id
        spot.notes = `Reservada para ${customer.name} - Plano ${customer.plan}`
      }
    })

  // Ocupar vagas com veículos ativos
  activeVehicles.forEach(session => {
    const spot = parkingSpots.find(s => s.number === session.spotNumber)
    if (spot && spot.status === "Disponível") {
      spot.status = "Ocupada"
      spot.currentVehiclePlate = session.vehicle.plate
      spot.occupiedSince = session.entryTime
      spot.notes = session.isMonthly ? "Mensalista" : "Horista"
    }
  })
}

updateSpotStatuses()

// Filtros e estatísticas úteis
export const availableSpots = parkingSpots.filter(s => s.status === "Disponível")
export const occupiedSpots = parkingSpots.filter(s => s.status === "Ocupada")
export const reservedSpots = parkingSpots.filter(s => s.status === "Reservada")
export const maintenanceSpots = parkingSpots.filter(s => s.status === "Manutenção")

export const spotsByFloor = (floor: SpotFloor) => parkingSpots.filter(s => s.floor === floor)
export const spotsByType = (type: SpotType) => parkingSpots.filter(s => s.type === type)

export const spotStats = {
  total: parkingSpots.length,
  available: availableSpots.length,
  occupied: occupiedSpots.length,
  reserved: reservedSpots.length,
  maintenance: maintenanceSpots.length,
  occupancyRate: Math.round((occupiedSpots.length / parkingSpots.length) * 100),
  byFloor: {
    "Subsolo": {
      total: spotsByFloor("Subsolo").length,
      available: spotsByFloor("Subsolo").filter(s => s.status === "Disponível").length,
      occupied: spotsByFloor("Subsolo").filter(s => s.status === "Ocupada").length
    },
    "Térreo": {
      total: spotsByFloor("Térreo").length,
      available: spotsByFloor("Térreo").filter(s => s.status === "Disponível").length,
      occupied: spotsByFloor("Térreo").filter(s => s.status === "Ocupada").length
    },
    "1º Andar": {
      total: spotsByFloor("1º Andar").length,
      available: spotsByFloor("1º Andar").filter(s => s.status === "Disponível").length,
      occupied: spotsByFloor("1º Andar").filter(s => s.status === "Ocupada").length
    },
    "2º Andar": {
      total: spotsByFloor("2º Andar").length,
      available: spotsByFloor("2º Andar").filter(s => s.status === "Disponível").length,
      occupied: spotsByFloor("2º Andar").filter(s => s.status === "Ocupada").length
    },
    "3º Andar": {
      total: spotsByFloor("3º Andar").length,
      available: spotsByFloor("3º Andar").filter(s => s.status === "Disponível").length,
      occupied: spotsByFloor("3º Andar").filter(s => s.status === "Ocupada").length
    }
  },
  byType: {
    "Regular": spotsByType("Regular").filter(s => s.status === "Disponível").length,
    "Coberta": spotsByType("Coberta").filter(s => s.status === "Disponível").length,
    "Preferencial": spotsByType("Preferencial").filter(s => s.status === "Disponível").length,
    "Elétrica": spotsByType("Elétrica").filter(s => s.status === "Disponível").length,
    "Moto": spotsByType("Moto").filter(s => s.status === "Disponível").length
  }
}

// Função auxiliar para encontrar vaga disponível
export const findAvailableSpot = (type?: SpotType, floor?: SpotFloor) => {
  let filtered = availableSpots

  if (type) {
    filtered = filtered.filter(s => s.type === type)
  }

  if (floor) {
    filtered = filtered.filter(s => s.floor === floor)
  }

  return filtered.length > 0 ? filtered[0] : null
}

// Mapa de ocupação por hora (últimas 24 horas)
export const occupancyByHour = Array.from({ length: 24 }, (_, hour) => {
  const baseOccupancy = 60
  const variance = 30

  // Picos: 8-10h, 12-14h, 18-20h
  let occupancy = baseOccupancy
  if (hour >= 8 && hour <= 10) occupancy += variance
  if (hour >= 12 && hour <= 14) occupancy += variance * 0.8
  if (hour >= 18 && hour <= 20) occupancy += variance * 1.2
  if (hour >= 0 && hour <= 6) occupancy -= variance * 0.5

  return {
    hour: `${String(hour).padStart(2, "0")}:00`,
    occupied: Math.min(150, Math.max(0, Math.floor(occupancy + (Math.random() * 10 - 5))))
  }
})
