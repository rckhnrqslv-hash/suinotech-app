import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { TABELA_NUTRICIONAL_EMBRAPA } from '../core/constants/embrapaData';
import { sanitizePositiveNumber } from '../core/security/sanitizer';
import { calcularDietaPiara } from '../core/utils/nutricaoCalculator';
import { FaseSuino, ResultadoCalculoPiara, SistemaAlimentacao } from '../types';

const FASES_LISTA = Object.values(TABELA_NUTRICIONAL_EMBRAPA);

export function CalcScreen() {
  const [qtdAnimais, setQtdAnimais] = useState('25');
  const [pesoAtual, setPesoAtual] = useState('45');
  const [faseSelecionada, setFaseSelecionada] = useState<FaseSuino>('CRESCIMENTO');
  const [sistema, setSistema] = useState<SistemaAlimentacao>('A_VONTADE');
  const [resultado, setResultado] = useState<ResultadoCalculoPiara | null>(null);

  const handleCalcular = () => {
    const qtd = Math.floor(sanitizePositiveNumber(qtdAnimais));
    const peso = sanitizePositiveNumber(pesoAtual);
    if (qtd <= 0) return;

    const calc = calcularDietaPiara(qtd, peso, faseSelecionada, sistema);
    setResultado(calc);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Calculadora Nutricional (Offline)</Text>
      <Text style={styles.headerSub}>Base técnica: Embrapa Suínos e Aves</Text>

      <View style={styles.card}>
        <Text style={styles.label}>1. Quantidade de animais na Piara (cabeças):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={qtdAnimais}
          onChangeText={setQtdAnimais}
          placeholder="Ex: 30"
        />

        <Text style={styles.label}>2. Peso médio atual dos suínos (kg):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={pesoAtual}
          onChangeText={setPesoAtual}
          placeholder="Ex: 45"
        />

        <Text style={styles.label}>3. Selecione a Fase Produtiva:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {FASES_LISTA.map((item) => {
            const ativo = item.fase === faseSelecionada;
            return (
              <TouchableOpacity
                key={item.fase}
                style={[styles.chip, ativo && styles.chipAtivo]}
                onPress={() => setFaseSelecionada(item.fase)}
              >
                <Text style={[styles.chipText, ativo && styles.chipTextAtivo]}>
                  {item.nomeExibicao}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.label}>4. Sistema de Arraçoamento:</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.toggleBtn, sistema === 'A_VONTADE' && styles.toggleAtivo]}
            onPress={() => setSistema('A_VONTADE')}
          >
            <Text style={[styles.toggleText, sistema === 'A_VONTADE' && styles.toggleTextAtivo]}>
              À Vontade
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, sistema === 'RESTRITA' && styles.toggleAtivo]}
            onPress={() => setSistema('RESTRITA')}
          >
            <Text style={[styles.toggleText, sistema === 'RESTRITA' && styles.toggleTextAtivo]}>
              Restrita (Terminação)
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.calcButton} onPress={handleCalcular}>
          <Text style={styles.calcButtonText}>Calcular Ração da Piara</Text>
        </TouchableOpacity>
      </View>

      {resultado && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Resultado: {resultado.fase.nomeExibicao}</Text>
          <Text style={styles.badge}>Faixa ideal: {resultado.fase.pesoOuIdade}</Text>

          <View style={styles.metricBox}>
            <Text style={styles.metricLabel}>Ração Pronta Diária (Total Piara):</Text>
            <Text style={styles.metricValue}>{resultado.racaoDiariaTotalKg} kg / dia</Text>
            <Text style={styles.metricSub}>
              Equivale a {resultado.sacosRacao40kgDia} sacos (40kg) por dia • {resultado.racaoMensalTotalKg} kg/mês
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Fábrica na Granja (Mistura Diária):</Text>
          <View style={styles.formulaBox}>
            <Text style={styles.formulaItem}>• Milho moído: {resultado.fabricacaoPropriaDiaKg.milho} kg</Text>
            <Text style={styles.formulaItem}>• Farelo de soja: {resultado.fabricacaoPropriaDiaKg.fareloSoja} kg</Text>
            <Text style={styles.formulaItem}>• Núcleo / Lácteos: {resultado.fabricacaoPropriaDiaKg.nucleoOuOutros} kg</Text>
            <Text style={styles.formulaNote}>{resultado.fase.formulaCaseiraBase.descricaoIngredientes}</Text>
          </View>

          <Text style={styles.sectionTitle}>Exigências Nutricionais e Estrutura:</Text>
          <Text style={styles.infoText}>
            • Proteína Bruta: {resultado.fase.proteinaBrutaPct}% | Lisina: {resultado.fase.lisinaPct}%
          </Text>
          <Text style={styles.infoText}>
            • Energia Metabolizável: {resultado.fase.energiaMetabolizavelKcal} kcal/kg
          </Text>
          <Text style={styles.infoText}>
            • Espaço mínimo de comedouro (piara): {resultado.espacoComedouroMinimoCm} cm
          </Text>

          <View style={styles.alertBox}>
            <Text style={styles.alertTitle}>Manejo Recomendado:</Text>
            <Text style={styles.alertText}>{resultado.fase.recomendacaoManejo}</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8' },
  content: { padding: 16, paddingBottom: 40 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1B4332', marginTop: 10 },
  headerSub: { fontSize: 13, color: '#52796F', marginBottom: 16 },
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, elevation: 2 },
  label: { fontSize: 14, fontWeight: '600', color: '#2D3748', marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E0',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#F8FAFC',
  },
  chipScroll: { flexDirection: 'row', marginVertical: 4 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
    marginRight: 8,
  },
  chipAtivo: { backgroundColor: '#2D6A4F' },
  chipText: { color: '#2D3748', fontWeight: '500' },
  chipTextAtivo: { color: '#FFF', fontWeight: 'bold' },
  row: { flexDirection: 'row', gap: 10, marginTop: 4 },
  toggleBtn: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E0',
    alignItems: 'center',
  },
  toggleAtivo: { backgroundColor: '#2D6A4F', borderColor: '#2D6A4F' },
  toggleText: { color: '#4A5568', fontWeight: '600' },
  toggleTextAtivo: { color: '#FFF' },
  calcButton: {
    backgroundColor: '#1B4332',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  calcButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  resultCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#2D6A4F',
    elevation: 2,
  },
  resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#1B4332' },
  badge: { fontSize: 12, color: '#52796F', marginBottom: 12 },
  metricBox: { backgroundColor: '#D8F3DC', padding: 12, borderRadius: 8, marginBottom: 14 },
  metricLabel: { fontSize: 13, color: '#1B4332', fontWeight: '600' },
  metricValue: { fontSize: 24, fontWeight: 'bold', color: '#081C15', marginVertical: 2 },
  metricSub: { fontSize: 12, color: '#2D6A4F' },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#2D3748', marginTop: 10, marginBottom: 6 },
  formulaBox: { backgroundColor: '#F8FAFC', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  formulaItem: { fontSize: 14, fontWeight: '600', color: '#1A202C', marginBottom: 2 },
  formulaNote: { fontSize: 12, color: '#4A5568', marginTop: 6, fontStyle: 'italic' },
  infoText: { fontSize: 13, color: '#2D3748', marginBottom: 4 },
  alertBox: { backgroundColor: '#FEF3C7', padding: 10, borderRadius: 8, marginTop: 12 },
  alertTitle: { fontSize: 13, fontWeight: 'bold', color: '#92400E' },
  alertText: { fontSize: 12, color: '#78350F', marginTop: 2 },
});
