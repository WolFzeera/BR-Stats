/**
 * BR-Stats Data Config & Rates (Year 2026)
 * Rates calculated per millisecond.
 */

export const BASE_DATE_2026_MS = 1767236400000;

export const dataRates = {
  // 1. POPULATION & DEMOGRAPHY (Total: 8)
  population: {
    base: 218200000,
    ratePerMs: 0.000035514967,
    label: "População Estimada do Brasil",
    category: "demography",
    sources: ["IBGE"]
  },
  births: {
    ratePerMs: 0.000082445459,
    label: "Nascimentos",
    category: "demography",
    sources: ["IBGE"]
  },
  deaths: {
    ratePerMs: 0.000046930492,
    label: "Mortes Gerais",
    category: "demography",
    sources: ["DATASUS"]
  },
  marriages: {
    ratePerMs: 0.0000317,
    label: "Casamentos Realizados",
    category: "demography",
    sources: ["Registro Civil"]
  },
  divorces: {
    ratePerMs: 0.00001268,
    label: "Divórcios Registrados",
    category: "demography",
    sources: ["Registro Civil"]
  },
  emigration: {
    ratePerMs: 0.000004756,
    label: "Brasileiros que Deixaram o País",
    category: "demography",
    sources: ["Receita Federal / Itamaraty"]
  },
  retirements: {
    ratePerMs: 0.00003805,
    label: "Aposentadorias Concedidas",
    category: "demography",
    sources: ["INSS"]
  },
  comingOfAge: {
    ratePerMs: 0.0000951,
    label: "Jovens Completando 18 Anos",
    category: "demography",
    sources: ["IBGE"]
  },

  // 2. ECONOMY & DIGITAL (Total: 9)
  taxes: {
    ratePerMs: 120.497209,
    label: "Impostos Arrecadados",
    category: "economy",
    isCurrency: true,
    sources: ["Impostômetro / IBPT"]
  },
  publicDebt: {
    ratePerMs: 19.0258,
    label: "Aumento da Dívida Pública",
    category: "economy",
    isCurrency: true,
    sources: ["Tesouro Nacional"]
  },
  publicSpending: {
    ratePerMs: 142.694,
    label: "Gastos do Governo Federal",
    category: "economy",
    isCurrency: true,
    sources: ["Portal da Transparência"]
  },
  pixVolume: {
    ratePerMs: 539.066463,
    label: "Dinheiro Movimentado via PIX",
    category: "economy",
    isCurrency: true,
    sources: ["BCB"]
  },
  pixTransactions: {
    ratePerMs: 1.426940,
    label: "Transações via PIX",
    category: "economy",
    sources: ["BCB"]
  },
  whatsapp: {
    ratePerMs: 1388.88,
    label: "Mensagens de WhatsApp (BR)",
    category: "economy",
    sources: ["Estimativas Digitais"]
  },
  ecommerceOrders: {
    ratePerMs: 0.01205,
    label: "Pedidos de E-commerce",
    category: "economy",
    sources: ["ABComm"]
  },
  creditCardVolume: {
    ratePerMs: 76.1035,
    label: "Compras no Cartão de Crédito",
    category: "economy",
    isCurrency: true,
    sources: ["Abecs"]
  },
  agroExports: {
    ratePerMs: 26.16,
    label: "Exportações do Agronegócio",
    category: "economy",
    isCurrency: true,
    sources: ["CNA / MAPA"]
  },
  appDownloads: {
    ratePerMs: 0.31709,
    label: "Downloads de Aplicativos Mobile",
    category: "economy",
    sources: ["Data.ai"]
  },
  smartphones: {
    ratePerMs: 0.001268391,
    label: "Smartphones Vendidos",
    category: "economy",
    sources: ["IDC Brasil"]
  },
  cnpjOpened: {
    ratePerMs: 0.0001205,
    label: "Novas Empresas Abertas",
    category: "economy",
    sources: ["Ministério da Economia"]
  },

  // 3. ENVIRONMENT, HEALTH & HABITS (Total: 12)
  waterConsumed: {
    ratePerMs: 507.35,
    label: "Água Tratada Consumida",
    unit: " L",
    category: "environment",
    sources: ["SNIS"]
  },
  electricity: {
    ratePerMs: 0.0158,
    label: "Energia Elétrica Consumida",
    unit: " MWh",
    category: "environment",
    sources: ["EPE"]
  },
  deforestation: {
    ratePerMs: 0.285388,
    label: "Área Desmatada (Amazônia)",
    unit: " m²",
    category: "environment",
    sources: ["INPE"]
  },
  treesPlanted: {
    ratePerMs: 0.00634,
    label: "Árvores Plantadas (Reflorestamento)",
    category: "environment",
    sources: ["IBA"]
  },
  wasteProduced: {
    ratePerMs: 2.441654,
    label: "Lixo Produzido (Resíduos)",
    unit: " kg",
    category: "environment",
    sources: ["ABRELPE"]
  },
  beef: {
    ratePerMs: 0.2061,
    label: "Carne Bovina Consumida",
    unit: " kg",
    category: "health",
    sources: ["CONAB"]
  },
  beer: {
    ratePerMs: 0.4756,
    label: "Cerveja Consumida",
    unit: " L",
    category: "health",
    sources: ["CervBrasil"]
  },
  coffeeVolume: {
    ratePerMs: 0.152206,
    label: "Litros de Café Consumidos",
    unit: " L",
    category: "health",
    sources: ["ABIC"]
  },
  cigarettes: {
    ratePerMs: 2.083333,
    label: "Cigarros Fumados",
    category: "health",
    sources: ["INCA"]
  },
  medicines: {
    ratePerMs: 0.1585,
    label: "Medicamentos Vendidos (Caixas)",
    category: "health",
    sources: ["Sindusfarma"]
  },
  bloodDonations: {
    ratePerMs: 0.00011,
    label: "Bolsas de Sangue Doadas",
    category: "health",
    sources: ["Min. Saúde"]
  },
  suicides: {
    ratePerMs: 0.00000046296,
    label: "Casos de Suicídio",
    category: "health",
    isSensitive: true,
    sources: ["DATASUS / CVV 188"]
  },

  // 4. JUSTICE & SECURITY (Total: 4)
  legalCases: {
    ratePerMs: 0.000983,
    label: "Novos Processos Judiciais",
    category: "justice_security",
    sources: ["CNJ"]
  },
  accidents: {
    ratePerMs: 0.00001902,
    label: "Acidentes de Trânsito",
    category: "justice_security",
    sources: ["Senatran / PRF"]
  },
  vehicleThefts: {
    ratePerMs: 0.000011732,
    label: "Veículos Roubados ou Furtados",
    category: "justice_security",
    sources: ["FBSP"]
  },
  homicides: {
    ratePerMs: 0.000001427,
    label: "Homicídios Registrados",
    category: "justice_security",
    sources: ["FBSP"]
  }
};
