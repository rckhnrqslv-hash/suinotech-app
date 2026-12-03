import { FaseSuino, ResultadoCalculoPiara, SistemaAlimentacao } from '../../types';
import { calcularEspacoComedouroCm, TABELA_NUTRICIONAL_EMBRAPA } from '../constants/embrapaData';

export function calcularDietaPiara(
  quantidadeAnimais: number,
  pesoMedioAtual: number,
  faseKey: FaseSuino,
  sistema: SistemaAlimentacao = 'A_VONTADE'
): ResultadoCalculoPiara {
  const dadosFase = TABELA_NUTRICIONAL_EMBRAPA[faseKey];
  
  let consumoPorCabeca = dadosFase.consumoMedioDiarioKg;
  if ((faseKey === 'CRESCIMENTO' || faseKey === 'TERMINACAO') && pesoMedioAtual > 0) {
    const estimativaPeso = pesoMedioAtual * 0.042;
    consumoPorCabeca = Math.min(Math.max(estimativaPeso, 1.2), 3.2);
  }

  if (sistema === 'RESTRITA' && faseKey === 'TERMINACAO') {
    consumoPorCabeca *= 0.88;
  }

  const racaoDiariaTotalKg = Number((quantidadeAnimais * consumoPorCabeca).toFixed(2));
  const racaoMensalTotalKg = Number((racaoDiariaTotalKg * 30).toFixed(2));
  const sacosRacao40kgDia = Number((racaoDiariaTotalKg / 40).toFixed(1));
  
  const espacoPorAnimal = calcularEspacoComedouroCm(pesoMedioAtual || 50, sistema);
  const espacoComedouroMinimoCm = Number((quantidadeAnimais * espacoPorAnimal).toFixed(1));

  const { milhoPct, fareloSojaPct, nucleoOuLacteoPct } = dadosFase.formulaCaseiraBase;

  return {
    quantidadeAnimais,
    pesoMedioAtual,
    fase: dadosFase,
    racaoDiariaTotalKg,
    racaoMensalTotalKg,
    sacosRacao40kgDia,
    espacoComedouroMinimoCm,
    fabricacaoPropriaDiaKg: {
      milho: Number(((racaoDiariaTotalKg * milhoPct) / 100).toFixed(2)),
      fareloSoja: Number(((racaoDiariaTotalKg * fareloSojaPct) / 100).toFixed(2)),
      nucleoOuOutros: Number(((racaoDiariaTotalKg * nucleoOuLacteoPct) / 100).toFixed(2)),
    },
  };
}
