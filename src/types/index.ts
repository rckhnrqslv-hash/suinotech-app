export type FaseSuino = 
  | 'PRE_INICIAL_1' 
  | 'PRE_INICIAL_2' 
  | 'INICIAL' 
  | 'CRESCIMENTO' 
  | 'TERMINACAO' 
  | 'GESTACAO' 
  | 'LACTACAO' 
  | 'CACHACO';

export type SistemaAlimentacao = 'A_VONTADE' | 'RESTRITA';

export interface ExigenciaNutricional {
  fase: FaseSuino;
  nomeExibicao: string;
  pesoOuIdade: string;
  consumoMedioDiarioKg: number;
  proteinaBrutaPct: number;
  energiaMetabolizavelKcal: number;
  lisinaPct: number;
  calcioPct: number;
  fosforoDispPct: number;
  formulaCaseiraBase: {
    milhoPct: number;
    fareloSojaPct: number;
    nucleoOuLacteoPct: number;
    descricaoIngredientes: string;
  };
  recomendacaoManejo: string;
}

export interface ResultadoCalculoPiara {
  quantidadeAnimais: number;
  pesoMedioAtual: number;
  fase: ExigenciaNutricional;
  racaoDiariaTotalKg: number;
  racaoMensalTotalKg: number;
  sacosRacao40kgDia: number;
  espacoComedouroMinimoCm: number;
  fabricacaoPropriaDiaKg: {
    milho: number;
    fareloSoja: number;
    nucleoOuOutros: number;
  };
}

export interface RegistroAudioSaude {
  id: number;
  titulo: string;
  observacaoAnimal: string;
  gravidade: 'NORMAL' | 'ATENCAO' | 'CHAMAR_VETERINARIO';
  caminho_do_arquivo: string;
  data: string;
}

export interface ItemCatalogoVet {
  id: string;
  nome: string;
  categoria: 'MEDICAMENTO' | 'SUPLEMENTO' | 'SINTOMA_GUIA';
  indicacao: string;
  dosagemOuProtocolo: string;
  alertaVeterinario: string;
}
