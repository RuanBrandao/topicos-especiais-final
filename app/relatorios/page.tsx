"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, TrendingUp, Users, Clock, DollarSign, Car, PieChart, BarChart3 } from "lucide-react"
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

export default function Relatorios() {
  const [dataInicio, setDataInicio] = useState("")
  const [dataFim, setDataFim] = useState("")
  const [tipoRelatorio, setTipoRelatorio] = useState("financeiro")

  // Mock data - relatórios
  const relatorioFinanceiro = {
    receitaTotal: 15750.0,
    receitaHoristas: 8950.0,
    receitaMensalistas: 6800.0,
    totalTransacoes: 245,
    ticketMedio: 64.29,
  }

  const relatorioOperacional = {
    totalEntradas: 189,
    totalSaidas: 175,
    tempoMedioEstacionamento: "2h 45min",
    ocupacaoMedia: 78,
    picoOcupacao: { horario: "14:30", ocupacao: 95 },
  }

  const movimentacaoRecente = [
    { data: "2024-12-09", entradas: 45, saidas: 42, receita: 890.5 },
    { data: "2024-12-08", entradas: 38, saidas: 40, receita: 756.0 },
    { data: "2024-12-07", entradas: 52, saidas: 48, receita: 1024.5 },
    { data: "2024-12-06", entradas: 41, saidas: 39, receita: 812.0 },
    { data: "2024-12-05", entradas: 47, saidas: 45, receita: 945.75 },
  ]

  const topMensalistas = [
    { nome: "João Silva", placa: "ABC-1234", diasUtilizados: 28, valorPago: 180.0 },
    { nome: "Maria Santos", placa: "DEF-5678", diasUtilizados: 25, valorPago: 180.0 },
    { nome: "Carlos Oliveira", placa: "GHI-9012", diasUtilizados: 22, valorPago: 180.0 },
    { nome: "Ana Costa", placa: "JKL-3456", diasUtilizados: 30, valorPago: 180.0 },
  ]

  // ETL Data - Insights from Python Analysis
  const etlInsights = {
    // Pie chart data for Recharts
    paymentTypeDistribution: [
      { name: 'Paid', value: 33.3, label: 'Paid' },
      { name: 'Unpaid/Contract', value: 66.7, label: 'Unpaid/Contract' }
    ],
    // Bar chart data for Recharts
    hourlyTraffic: [
      { hour: '0', entries: 290000 },
      { hour: '1', entries: 290000 },
      { hour: '2', entries: 290000 },
      { hour: '3', entries: 290000 },
      { hour: '4', entries: 290000 },
      { hour: '5', entries: 290000 },
      { hour: '6', entries: 290000 },
      { hour: '7', entries: 290000 },
      { hour: '8', entries: 290000 },
      { hour: '9', entries: 290000 },
      { hour: '10', entries: 290000 },
      { hour: '11', entries: 290000 },
      { hour: '12', entries: 290000 },
      { hour: '13', entries: 290000 },
      { hour: '14', entries: 290000 },
      { hour: '15', entries: 290000 },
      { hour: '16', entries: 290000 },
      { hour: '17', entries: 290000 },
      { hour: '18', entries: 290000 },
      { hour: '19', entries: 290000 },
      { hour: '20', entries: 290000 },
      { hour: '21', entries: 290000 },
      { hour: '22', entries: 290000 },
      { hour: '23', entries: 290000 }
    ]
  }

  // Colors matching the original charts
  const COLORS = {
    pie: ['#ff6b9d', '#4dabf7'], // Pink and Blue from the original pie chart
    bar: '#4dabf7' // Blue from the original bar chart
  }

  const gerarRelatorio = () => {
    // Simular geração de relatório
    alert(`Relatório ${tipoRelatorio} gerado para o período de ${dataInicio} a ${dataFim}`)
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Relatórios e Histórico</h1>
          <p className="text-muted-foreground">Análise detalhada das operações do estacionamento</p>
        </div>

        {/* Filtros para Geração de Relatórios */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Gerar Relatório Personalizado</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <Label htmlFor="dataInicio">Data Início</Label>
                <Input id="dataInicio" type="date" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dataFim">Data Fim</Label>
                <Input id="dataFim" type="date" value={dataFim} onChange={(e) => setDataFim(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tipoRelatorio">Tipo de Relatório</Label>
                <Select value={tipoRelatorio} onValueChange={setTipoRelatorio}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financeiro">Financeiro</SelectItem>
                    <SelectItem value="operacional">Operacional</SelectItem>
                    <SelectItem value="mensalistas">Mensalistas</SelectItem>
                    <SelectItem value="completo">Completo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={gerarRelatorio} className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Gerar Relatório</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Resumo Executivo */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Receita Total</p>
                  <p className="text-xl font-bold text-green-600">
                    R$ {relatorioFinanceiro.receitaTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Total de Entradas</p>
                  <p className="text-xl font-bold text-blue-600">{relatorioOperacional.totalEntradas}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Tempo Médio</p>
                  <p className="text-xl font-bold text-purple-600">{relatorioOperacional.tempoMedioEstacionamento}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-orange-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Ocupação Média</p>
                  <p className="text-xl font-bold text-orange-600">{relatorioOperacional.ocupacaoMedia}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs de Relatórios */}
        <Tabs defaultValue="financeiro" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
            <TabsTrigger value="operacional">Operacional</TabsTrigger>
            <TabsTrigger value="movimentacao">Movimentação</TabsTrigger>
            <TabsTrigger value="mensalistas">Mensalistas</TabsTrigger>
            <TabsTrigger value="analytics">Analytics ETL</TabsTrigger>
          </TabsList>

          {/* Tab: Relatório Financeiro */}
          <TabsContent value="financeiro">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Receita por Tipo de Cliente</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-blue-600" />
                        <span>Horistas</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">R$ {relatorioFinanceiro.receitaHoristas.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.round((relatorioFinanceiro.receitaHoristas / relatorioFinanceiro.receitaTotal) * 100)}%
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-purple-600" />
                        <span>Mensalistas</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">R$ {relatorioFinanceiro.receitaMensalistas.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.round(
                            (relatorioFinanceiro.receitaMensalistas / relatorioFinanceiro.receitaTotal) * 100,
                          )}
                          %
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Métricas Financeiras</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Total de Transações:</span>
                      <span className="font-bold">{relatorioFinanceiro.totalTransacoes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ticket Médio:</span>
                      <span className="font-bold">R$ {relatorioFinanceiro.ticketMedio.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Receita Total:</span>
                      <span className="font-bold text-green-600">R$ {relatorioFinanceiro.receitaTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Relatório Operacional */}
          <TabsContent value="operacional">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Movimentação de Veículos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Total de Entradas:</span>
                      <span className="font-bold text-green-600">{relatorioOperacional.totalEntradas}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total de Saídas:</span>
                      <span className="font-bold text-blue-600">{relatorioOperacional.totalSaidas}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Veículos no Pátio:</span>
                      <span className="font-bold">
                        {relatorioOperacional.totalEntradas - relatorioOperacional.totalSaidas}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Indicadores de Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Tempo Médio de Estacionamento:</span>
                      <span className="font-bold">{relatorioOperacional.tempoMedioEstacionamento}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ocupação Média:</span>
                      <span className="font-bold">{relatorioOperacional.ocupacaoMedia}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pico de Ocupação:</span>
                      <div className="text-right">
                        <div className="font-bold">{relatorioOperacional.picoOcupacao.ocupacao}%</div>
                        <div className="text-sm text-muted-foreground">{relatorioOperacional.picoOcupacao.horario}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Movimentação Diária */}
          <TabsContent value="movimentacao">
            <Card>
              <CardHeader>
                <CardTitle>Movimentação dos Últimos 5 Dias</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Entradas</TableHead>
                      <TableHead>Saídas</TableHead>
                      <TableHead>Saldo</TableHead>
                      <TableHead>Receita</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {movimentacaoRecente.map((dia) => (
                      <TableRow key={dia.data}>
                        <TableCell>{new Date(dia.data).toLocaleDateString("pt-BR")}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+{dia.entradas}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">-{dia.saidas}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className={dia.entradas - dia.saidas >= 0 ? "text-green-600" : "text-red-600"}>
                            {dia.entradas - dia.saidas > 0 ? "+" : ""}
                            {dia.entradas - dia.saidas}
                          </span>
                        </TableCell>
                        <TableCell className="font-medium">R$ {dia.receita.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Relatório de Mensalistas */}
          <TabsContent value="mensalistas">
            <Card>
              <CardHeader>
                <CardTitle>Top Mensalistas por Utilização</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Placa</TableHead>
                      <TableHead>Dias Utilizados</TableHead>
                      <TableHead>Valor Pago</TableHead>
                      <TableHead>Utilização</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topMensalistas.map((mensalista, index) => (
                      <TableRow key={mensalista.placa}>
                        <TableCell className="font-medium">{mensalista.nome}</TableCell>
                        <TableCell>{mensalista.placa}</TableCell>
                        <TableCell>{mensalista.diasUtilizados} dias</TableCell>
                        <TableCell>R$ {mensalista.valorPago.toFixed(2)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-muted rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${(mensalista.diasUtilizados / 30) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm">{Math.round((mensalista.diasUtilizados / 30) * 100)}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Analytics ETL */}
          <TabsContent value="analytics">
            <div className="space-y-6">
              {/* ETL Insights Header */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Insights de Análise ETL</span>
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Dados processados através de análise ETL em Python para insights avançados
                  </p>
                </CardHeader>
              </Card>

              {/* Payment Type Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <PieChart className="h-5 w-5" />
                      <span>Proporção de Sessões Pagas vs. Não Pagas/Contrato</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Recharts Pie Chart */}
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsPieChart>
                            <Pie
                              data={etlInsights.paymentTypeDistribution}
                              cx="50%"
                              cy="50%"
                              outerRadius={100}
                              innerRadius={40}
                              paddingAngle={2}
                              dataKey="value"
                              animationBegin={0}
                              animationDuration={1500}
                              animationEasing="ease-out"
                            >
                              {etlInsights.paymentTypeDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS.pie[index % COLORS.pie.length]} />
                              ))}
                            </Pie>
                            <Tooltip 
                              formatter={(value: number) => [`${value}%`, 'Porcentagem']}
                              labelStyle={{ color: '#000' }}
                              contentStyle={{ 
                                backgroundColor: '#fff', 
                                border: '1px solid #ccc',
                                borderRadius: '8px'
                              }}
                            />
                            <Legend 
                              verticalAlign="bottom" 
                              height={36}
                              formatter={(value) => value === 'Paid' ? 'Sessões Pagas' : 'Não Pagas/Contrato'}
                            />
                          </RechartsPieChart>
                        </ResponsiveContainer>
                      </div>
                      
                      {/* Summary Stats */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.pie[0] }}></div>
                            <span className="font-medium">Sessões Pagas</span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-red-600">{etlInsights.paymentTypeDistribution[0].value}%</div>
                            <div className="text-sm text-muted-foreground">Pagamento por hora</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.pie[1] }}></div>
                            <span className="font-medium">Não Pagas/Contrato</span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-blue-600">{etlInsights.paymentTypeDistribution[1].value}%</div>
                            <div className="text-sm text-muted-foreground">Mensalistas e isenções</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Hourly Traffic Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Volume de Entradas por Hora</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Recharts Bar Chart */}
                      <div className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsBarChart
                            data={etlInsights.hourlyTraffic}
                            margin={{
                              top: 20,
                              right: 30,
                              left: 20,
                              bottom: 5,
                            }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                            <XAxis 
                              dataKey="hour" 
                              axisLine={false}
                              tickLine={false}
                              tick={{ fontSize: 12, fill: '#666' }}
                            />
                            <YAxis 
                              axisLine={false}
                              tickLine={false}
                              tick={{ fontSize: 12, fill: '#666' }}
                              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                            />
                            <Tooltip 
                              formatter={(value: number) => [`${(value / 1000).toFixed(0)}k`, 'Entradas']}
                              labelFormatter={(label: string) => `Hora: ${label}:00`}
                              contentStyle={{ 
                                backgroundColor: '#fff', 
                                border: '1px solid #ccc',
                                borderRadius: '8px'
                              }}
                            />
                            <Bar 
                              dataKey="entries" 
                              fill={COLORS.bar}
                              radius={[4, 4, 0, 0]}
                              animationDuration={2000}
                              animationBegin={300}
                            />
                          </RechartsBarChart>
                        </ResponsiveContainer>
                      </div>
                      
                      {/* Summary Stats */}
                      <div className="mt-6 p-4 bg-muted rounded-lg">
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-blue-600">290k</div>
                            <div className="text-sm text-muted-foreground">Entradas/Hora</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">24h</div>
                            <div className="text-sm text-muted-foreground">Operação Contínua</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* ETL Processing Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Informações do Processamento ETL</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">Python</div>
                      <p className="text-sm text-muted-foreground">Linguagem de Processamento</p>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">ETL</div>
                      <p className="text-sm text-muted-foreground">Extract, Transform, Load</p>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-green-600">Real-time</div>
                      <p className="text-sm text-muted-foreground">Análise em Tempo Real</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
