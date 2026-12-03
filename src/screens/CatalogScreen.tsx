import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MockVetService } from '../services/mockVetService';
import { ItemCatalogoVet } from '../types';

export function CatalogScreen() {
  const [busca, setBusca] = useState('');
  const [itens, setItens] = useState<ItemCatalogoVet[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    buscarDados();
  }, [busca]);

  const buscarDados = async () => {
    setLoading(true);
    const res = await MockVetService.buscarCatalogo(busca);
    setItens(res);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Guia Clinico e Medicamentos</Text>
      <Text style={styles.headerSub}>Base Online Simulada (Dados Mocados - MVP)</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Buscar sintoma, remedio ou suplemento..."
        value={busca}
        onChangeText={setBusca}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#2D6A4F" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={itens}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.badgeRow}>
                <Text style={styles.badge}>{item.categoria.replace('_', ' ')}</Text>
              </View>
              <Text style={styles.title}>{item.nome}</Text>
              <Text style={styles.label}>Indicacao / Sintomas:</Text>
              <Text style={styles.text}>{item.indicacao}</Text>

              <Text style={styles.label}>Protocolo / Dosagem de Referencia:</Text>
              <Text style={styles.text}>{item.dosagemOuProtocolo}</Text>

              <View style={styles.alertBox}>
                <Text style={styles.alertText}>{item.alertaVeterinario}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8', padding: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1B4332', marginTop: 10 },
  headerSub: { fontSize: 13, color: '#52796F', marginBottom: 12 },
  searchInput: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CBD5E0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 15,
  },
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 14, marginBottom: 12, elevation: 2 },
  badgeRow: { flexDirection: 'row', marginBottom: 6 },
  badge: {
    backgroundColor: '#D8F3DC',
    color: '#1B4332',
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  title: { fontSize: 16, fontWeight: 'bold', color: '#1A202C', marginBottom: 6 },
  label: { fontSize: 12, fontWeight: 'bold', color: '#4A5568', marginTop: 6 },
  text: { fontSize: 13, color: '#2D3748', marginTop: 2 },
  alertBox: { backgroundColor: '#FED7D7', padding: 8, borderRadius: 6, marginTop: 10 },
  alertText: { fontSize: 12, fontWeight: 'bold', color: '#9B2C2C' },
});
