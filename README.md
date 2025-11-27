# Sistema de Gerenciamento de Estacionamento

Um sistema moderno e completo para gerenciamento de estacionamentos, desenvolvido com Next.js 14 e React.

## Funcionalidades

- **Controle de Entrada/Saída**: Registro e gerenciamento de veículos
- **Gestão de Vagas**: Monitoramento em tempo real da disponibilidade de vagas
- **Mensalistas**: Cadastro e gerenciamento de clientes mensalistas
- **Controle de Pagamentos**: Sistema de pagamentos e cobrança
- **Tabela de Preços**: Configuração flexível de valores e tarifas
- **Relatórios**: Dashboards e relatórios detalhados de operação

## Tecnologias Utilizadas

- [Next.js 14](https://nextjs.org/) - Framework React
- [React 18](https://react.dev/) - Biblioteca JavaScript
- [TypeScript](https://www.typescriptlang.org/) - Tipagem estática
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Radix UI](https://www.radix-ui.com/) - Componentes acessíveis
- [React Hook Form](https://react-hook-form.com/) - Gerenciamento de formulários
- [Zod](https://zod.dev/) - Validação de schemas
- [Recharts](https://recharts.org/) - Gráficos e visualizações
- [date-fns](https://date-fns.org/) - Manipulação de datas
- [Lucide React](https://lucide.dev/) - Ícones

## Pré-requisitos

- Node.js 18+
- npm ou yarn

## Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd ParkingLotProject
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## Estrutura do Projeto

```
├── app/                    # Páginas e rotas (App Router)
│   ├── entrada/           # Módulo de entrada de veículos
│   ├── saida/             # Módulo de saída de veículos
│   ├── vagas/             # Gestão de vagas
│   ├── mensalistas/       # Cadastro de mensalistas
│   ├── pagamentos/        # Controle de pagamentos
│   ├── precos/            # Tabela de preços
│   └── relatorios/        # Dashboards e relatórios
├── components/            # Componentes reutilizáveis
├── data/                  # Dados e configurações
├── hooks/                 # Custom hooks
├── lib/                   # Utilitários e helpers
├── public/                # Arquivos estáticos
└── styles/                # Estilos globais
```

## Licença

Este projeto é privado e proprietário.
