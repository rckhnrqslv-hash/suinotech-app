import { ExigenciaNutricional, FaseSuino } from '../../types';

export const TABELA_NUTRICIONAL_EMBRAPA: Record<FaseSuino, ExigenciaNutricional> = {
  PRE_INICIAL_1: {
    fase: 'PRE_INICIAL_1',
    nomeExibicao: 'Leitões - Pré-Inicial 1',
    pesoOuIdade: '10 a 35 dias de vida (desmame 21d)',
    consumoMedioDiarioKg: 0.35,
    proteinaBrutaPct: 19.0,
    energiaMetabolizavelKcal: 3360,
    lisinaPct: 1.40,
    calcioPct: 0.90,
    fosforoDispPct: 0.55,
    formulaCaseiraBase: {
      milhoPct: 50,
      fareloSojaPct: 15,
      nucleoOuLacteoPct: 35,
      descricaoIngredientes: '50% Milho moído, 15% Soja extrusada, 25% Soro de leite em pó + 10% Leite desnatado/Núcleo pré-inicial.'
    },
    recomendacaoManejo: 'Fornecer em comedouro exclusivo (sem acesso da porca). Limpar sobras diariamente para evitar fermentação e diarreia.'
  },
  PRE_INICIAL_2: {
    fase: 'PRE_INICIAL_2',
    nomeExibicao: 'Leitões - Pré-Inicial 2',
    pesoOuIdade: '35 a 49 dias de vida',
    consumoMedioDiarioKg: 0.75,
    proteinaBrutaPct: 18.0,
    energiaMetabolizavelKcal: 3350,
    lisinaPct: 1.25,
    calcioPct: 0.85,
    fosforoDispPct: 0.48,
    formulaCaseiraBase: {
      milhoPct: 62,
      fareloSojaPct: 24,
      nucleoOuLacteoPct: 14,
      descricaoIngredientes: '62% Milho moído, 24% Farelo de soja, 10% Soro de leite em pó + 4% Óleo de soja e Núcleo.'
    },
    recomendacaoManejo: 'Fase crítica pós-desmame. Garantir água limpa à vontade e transição gradual para a ração inicial.'
  },
  INICIAL: {
    fase: 'INICIAL',
    nomeExibicao: 'Leitões - Inicial (Creche)',
    pesoOuIdade: '49 dias até 22-25 kg',
    consumoMedioDiarioKg: 1.15,
    proteinaBrutaPct: 17.0,
    energiaMetabolizavelKcal: 3300,
    lisinaPct: 1.15,
    calcioPct: 0.80,
    fosforoDispPct: 0.40,
    formulaCaseiraBase: {
      milhoPct: 68,
      fareloSojaPct: 28,
      nucleoOuLacteoPct: 4,
      descricaoIngredientes: '68% Milho moído, 28% Farelo de soja, 4% Núcleo Inicial (sem necessidade de ingredientes lácteos).'
    },
    recomendacaoManejo: 'Alimentação à vontade para maximizar a deposição de tecido magro.'
  },
  CRESCIMENTO: {
    fase: 'CRESCIMENTO',
    nomeExibicao: 'Crescimento',
    pesoOuIdade: '23-25 kg até 55 kg',
    consumoMedioDiarioKg: 1.90,
    proteinaBrutaPct: 16.0,
    energiaMetabolizavelKcal: 3280,
    lisinaPct: 0.85,
    calcioPct: 0.72,
    fosforoDispPct: 0.28,
    formulaCaseiraBase: {
      milhoPct: 73,
      fareloSojaPct: 23.5,
      nucleoOuLacteoPct: 3.5,
      descricaoIngredientes: '73% Milho moído, 23,5% Farelo de soja, 3,5% Núcleo Crescimento.'
    },
    recomendacaoManejo: 'Fornecer à vontade. Atenção redobrada à regulagem dos comedouros para evitar desperdício.'
  },
  TERMINACAO: {
    fase: 'TERMINACAO',
    nomeExibicao: 'Terminação (Engorda)',
    pesoOuIdade: '55 kg até o abate (115-120 kg)',
    consumoMedioDiarioKg: 3.00,
    proteinaBrutaPct: 14.0,
    energiaMetabolizavelKcal: 3250,
    lisinaPct: 0.72,
    calcioPct: 0.60,
    fosforoDispPct: 0.19,
    formulaCaseiraBase: {
      milhoPct: 78,
      fareloSojaPct: 19,
      nucleoOuLacteoPct: 3,
      descricaoIngredientes: '78% Milho moído, 19% Farelo de soja, 3% Núcleo Terminação.'
    },
    recomendacaoManejo: 'Pode ser à vontade ou restrita (com orientação técnica) para reduzir gordura na carcaça.'
  },
  GESTACAO: {
    fase: 'GESTACAO',
    nomeExibicao: 'Matrizes - Gestação',
    pesoOuIdade: 'Fêmeas gestantes (114 dias)',
    consumoMedioDiarioKg: 2.20,
    proteinaBrutaPct: 13.5,
    energiaMetabolizavelKcal: 3210,
    lisinaPct: 0.60,
    calcioPct: 0.75,
    fosforoDispPct: 0.32,
    formulaCaseiraBase: {
      milhoPct: 79,
      fareloSojaPct: 17,
      nucleoOuLacteoPct: 4,
      descricaoIngredientes: '79% Milho moído, 17% Farelo de soja, 4% Núcleo Gestação (admite inclusão de fibras até 80 dias).'
    },
    recomendacaoManejo: 'Arraçoamento controlado! Evitar excesso nas primeiras 3 semanas (risco de reabsorção embrionária).'
  },
  LACTACAO: {
    fase: 'LACTACAO',
    nomeExibicao: 'Matrizes - Lactação',
    pesoOuIdade: 'Fêmeas amamentando',
    consumoMedioDiarioKg: 6.00,
    proteinaBrutaPct: 18.0,
    energiaMetabolizavelKcal: 3300,
    lisinaPct: 1.00,
    calcioPct: 1.00,
    fosforoDispPct: 0.46,
    formulaCaseiraBase: {
      milhoPct: 66,
      fareloSojaPct: 29.5,
      nucleoOuLacteoPct: 4.5,
      descricaoIngredientes: '66% Milho moído, 29,5% Farelo de soja, 4,5% Núcleo Lactação.'
    },
    recomendacaoManejo: 'Alta demanda nutricional para produção de leite e preservação da condição corporal da matriz.'
  },
  CACHACO: {
    fase: 'CACHACO',
    nomeExibicao: 'Cachaços (Reprodutores)',
    pesoOuIdade: 'Machos adultos em reprodução',
    consumoMedioDiarioKg: 2.50,
    proteinaBrutaPct: 14.5,
    energiaMetabolizavelKcal: 3210,
    lisinaPct: 0.65,
    calcioPct: 0.75,
    fosforoDispPct: 0.32,
    formulaCaseiraBase: {
      milhoPct: 77,
      fareloSojaPct: 19,
      nucleoOuLacteoPct: 4,
      descricaoIngredientes: '77% Milho moído, 19% Farelo de soja, 4% Núcleo Reprodução/Gestação.'
    },
    recomendacaoManejo: 'Controlar peso vivo! Excesso de energia causa sobrepeso e perda de libido; falta reduz qualidade do sêmen.'
  }
};

export function calcularEspacoComedouroCm(pesoKg: number, sistema: 'A_VONTADE' | 'RESTRITA'): number {
  if (pesoKg <= 10) return sistema === 'RESTRITA' ? 14.0 : 3.5;
  if (pesoKg <= 40) return sistema === 'RESTRITA' ? 22.0 : 5.5;
  if (pesoKg <= 50) return sistema === 'RESTRITA' ? 23.5 : 5.9;
  if (pesoKg <= 60) return sistema === 'RESTRITA' ? 25.0 : 6.3;
  if (pesoKg <= 70) return sistema === 'RESTRITA' ? 26.5 : 6.6;
  if (pesoKg <= 80) return sistema === 'RESTRITA' ? 27.5 : 6.9;
  if (pesoKg <= 90) return sistema === 'RESTRITA' ? 28.5 : 7.1;
  return sistema === 'RESTRITA' ? 29.5 : 7.4;
}
