import { sanitizeInput } from '../core/security/sanitizer';
import { ItemCatalogoVet } from '../types';

const DADOS_MOCADOS_VET: ItemCatalogoVet[] = [
  {
    id: '1',
    nome: 'Diarreia Neonatal / Pós-Desmame (Colibacilose)',
    categoria: 'SINTOMA_GUIA',
    indicacao: 'Fezes líquidas amareladas ou esbranquiçadas, desidratação e perda de peso em leitões.',
    dosagemOuProtocolo: 'Limpar comedouros diariamente, fornecer soro hidratante oral, revisar digestibilidade da ração pré-inicial e manter baia seca e aquecida.',
    alertaVeterinario: 'CHAMAR VETERINÁRIO SE: Mais de 15% da leitegada apresentar apatia intensa, olhos fundos ou mortalidade súbita.'
  },
  {
    id: '2',
    nome: 'Tosse Seca e Espirros (Rinite / Pneumonia Enzoótica)',
    categoria: 'SINTOMA_GUIA',
    indicacao: 'Tosse persistente ao movimentar o lote na fase de creche/crescimento, corrimento nasal.',
    dosagemOuProtocolo: 'Reduzir poeira da ração, melhorar ventilação sem corrente de ar frio direto e isolar animais com febre.',
    alertaVeterinario: 'CHAMAR VETERINÁRIO SE: Houver respiração abdominal ("batimento de flanco"), febre acima de 40°C ou orelhas arroxeadas.'
  },
  {
    id: '3',
    nome: 'Ferro Dextrano Injetável 20%',
    categoria: 'MEDICAMENTO',
    indicacao: 'Prevenção de anemia ferropriva em leitões recém-nascidos (criados em piso sem acesso à terra).',
    dosagemOuProtocolo: 'Aplicação intramuscular profunda no pescoço (1 a 2 mL) entre o 2º e o 3º dia de vida.',
    alertaVeterinario: 'Usar agulha estéril descartável e respeitar rigorosamente a bula do fabricante.'
  },
  {
    id: '4',
    nome: 'Florfenicol 30% (Antibiótico Respiratório)',
    categoria: 'MEDICAMENTO',
    indicacao: 'Tratamento de infecções respiratórias bacterianas (Actinobacillus, Pasteurella).',
    dosagemOuProtocolo: 'Dose de referência: 15 mg/kg de peso vivo (1 mL para cada 20 kg) via intramuscular, repetir após 48h.',
    alertaVeterinario: 'OBRIGATÓRIO: Prescrição veterinária e respeito ao período de carência antes do abate.'
  },
  {
    id: '5',
    nome: 'Núcleo Vitamínico-Mineral + Aminoácidos (Lisina/Metionina)',
    categoria: 'SUPLEMENTO',
    indicacao: 'Balanceamento nutricional para fabricação de ração na granja (crescimento, terminação e lactação).',
    dosagemOuProtocolo: 'Incluir de 3% a 4,5% na batida (30 a 45 kg por tonelada de ração), realizando pré-mistura em 15 kg de milho.',
    alertaVeterinario: 'Armazenar em local seco/arejado e utilizar em até 30 dias após a fabricação (recomendação Embrapa).'
  },
  {
    id: '6',
    nome: 'Probiótico e Ácidos Orgânicos (Saúde Intestinal)',
    categoria: 'SUPLEMENTO',
    indicacao: 'Estabilização da flora intestinal de leitões no desmame (21 a 28 dias) e redução de diarreias.',
    dosagemOuProtocolo: 'Misturar na ração pré-inicial conforme recomendação do rótulo durante os primeiros 14 dias pós-desmame.',
    alertaVeterinario: 'Não substitui o tratamento com antibióticos em casos de infecção sistêmica grave.'
  }
];

export const MockVetService = {
  async buscarCatalogo(termoBusca: string = ''): Promise<ItemCatalogoVet[]> {
    // Simula latência de consulta online (400ms)
    await new Promise((resolve) => setTimeout(resolve, 400));

    const termoLimpo = sanitizeInput(termoBusca, 60).toLowerCase();
    if (!termoLimpo) {
      return DADOS_MOCADOS_VET;
    }

    return DADOS_MOCADOS_VET.filter(
      (item) =>
        item.nome.toLowerCase().includes(termoLimpo) ||
        item.indicacao.toLowerCase().includes(termoLimpo) ||
        item.categoria.toLowerCase().includes(termoLimpo)
    );
  },
};
