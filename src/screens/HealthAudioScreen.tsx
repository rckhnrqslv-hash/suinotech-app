import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { AudioRepository } from '../database/repositories/audioRepository';
import { AudioService } from '../services/audioService';
import { RegistroAudioSaude } from '../types';

export function HealthAudioScreen() {
  const [registros, setRegistros] = useState<RegistroAudioSaude[]>([]);
  const [titulo, setTitulo] = useState('');
  const [observacao, setObservacao] = useState('');
  const [gravidade, setGravidade] = useState<'NORMAL' | 'ATENCAO' | 'CHAMAR_VETERINARIO'>('NORMAL');

  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [tocandoId, setTocandoId] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editItem, setEditItem] = useState<RegistroAudioSaude | null>(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editObs, setEditObs] = useState('');

  useEffect(() => {
    carregarRegistros();
    return () => {
      if (sound) sound.unloadAsync();
    };
  }, []);

  const carregarRegistros = async () => {
    const lista = await AudioRepository.listarTodos();
    setRegistros(lista);
  };

  const handleIniciarGravacao = async () => {
    try {
      const rec = await AudioService.iniciarGravacao();
      setRecording(rec);
    } catch (err: any) {
      Alert.alert('Permissao Necessaria', err.message || 'Nao foi possivel acessar o microfone.');
    }
  };

  const handlePararESalvar = async () => {
    if (!recording) return;
    try {
      const caminhoSeguro = await AudioService.pararESalvarGravacao(recording);
      setRecording(null);

      await AudioRepository.criar(
        titulo || 'Registro Clinico da Baia',
        observacao || 'Observacao gravada em audio.',
        gravidade,
        caminhoSeguro
      );

      setTitulo('');
      setObservacao('');
      setGravidade('NORMAL');
      await carregarRegistros();
      Alert.alert('Sucesso', 'Nota de saude e audio salvos no banco seguro!');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao salvar a gravacao.');
    }
  };

  const handleImportarAudio = async () => {
    try {
      const importado = await AudioService.importarAudioExterno();
      if (!importado) return;

      await AudioRepository.criar(
        titulo || importado.nomeOriginal,
        observacao || 'Audio importado do dispositivo.',
        gravidade,
        importado.uri
      );

      setTitulo('');
      setObservacao('');
      await carregarRegistros();
      Alert.alert('Importado', 'Arquivo de audio copiado para a pasta segura do app.');
    } catch (error) {
      Alert.alert('Erro', 'Nao foi possivel importar o arquivo.');
    }
  };

  const handlePlayPause = async (item: RegistroAudioSaude) => {
    try {
      if (tocandoId === item.id && sound) {
        if (isPaused) {
          await sound.playAsync();
          setIsPaused(false);
        } else {
          await sound.pauseAsync();
          setIsPaused(true);
        }
        return;
      }

      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: item.caminho_do_arquivo },
        { shouldPlay: true }
      );

      setSound(newSound);
      setTocandoId(item.id);
      setIsPaused(false);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          setTocandoId(null);
          setIsPaused(false);
        }
      });
    } catch (error) {
      Alert.alert('Erro de Reproducao', 'Arquivo de audio nao encontrado ou corrompido.');
    }
  };

  const handleStopAudio = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setTocandoId(null);
      setIsPaused(false);
    }
  };

  const abrirModalEdicao = (item: RegistroAudioSaude) => {
    setEditItem(item);
    setEditTitulo(item.titulo);
    setEditObs(item.observacaoAnimal);
    setEditModalVisible(true);
  };

  const salvarEdicao = async () => {
    if (!editItem) return;
    await AudioRepository.atualizarTitulo(editItem.id, editTitulo, editObs);
    setEditModalVisible(false);
    await carregarRegistros();
  };

  const handleExcluir = (item: RegistroAudioSaude) => {
    Alert.alert('Excluir Registro', 'Deseja apagar "' + item.titulo + '" permanentemente?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          if (tocandoId === item.id) await handleStopAudio();
          await AudioService.excluirArquivoFisico(item.caminho_do_arquivo);
          await AudioRepository.excluir(item.id);
          await carregarRegistros();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Saude do Plantel e Diario de Voz</Text>
      <Text style={styles.headerSub}>Registre sintomas, tratamentos e alertas veterinarios</Text>

      <View style={styles.formCard}>
        <TextInput
          style={styles.input}
          placeholder="Titulo (ex: Baia 03 - Leitoes com tosse)"
          value={titulo}
          onChangeText={setTitulo}
        />
        <TextInput
          style={styles.input}
          placeholder="Anotacao de manejo / tratamento aplicado..."
          value={observacao}
          onChangeText={setObservacao}
        />

        <View style={styles.gravidadeRow}>
          {(['NORMAL', 'ATENCAO', 'CHAMAR_VETERINARIO'] as const).map((nivel) => (
            <TouchableOpacity
              key={nivel}
              style={[
                styles.gravBtn,
                gravidade === nivel && styles.gravBtnAtivo,
                nivel === 'CHAMAR_VETERINARIO' && gravidade === nivel && { backgroundColor: '#C53030' },
              ]}
              onPress={() => setGravidade(nivel)}
            >
              <Text style={[styles.gravText, gravidade === nivel && { color: '#FFF' }]}>
                {nivel === 'NORMAL' ? 'Normal' : nivel === 'ATENCAO' ? 'Atencao' : 'Chamar Vet!'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionRow}>
          {!recording ? (
            <TouchableOpacity style={styles.recordBtn} onPress={handleIniciarGravacao}>
              <Ionicons name="mic" size={20} color="#FFF" />
              <Text style={styles.btnText}>Gravar Audio</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.stopRecordBtn} onPress={handlePararESalvar}>
              <Ionicons name="stop-circle" size={20} color="#FFF" />
              <Text style={styles.btnText}>Parar e Salvar</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.importBtn} onPress={handleImportarAudio}>
            <Ionicons name="folder-open" size={20} color="#1B4332" />
            <Text style={styles.importBtnText}>Importar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={registros}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.audioCard,
              item.gravidade === 'CHAMAR_VETERINARIO' && { borderLeftColor: '#C53030', borderLeftWidth: 5 },
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardDate}>{item.data}</Text>
            </View>
            {!!item.observacaoAnimal && (
              <Text style={styles.cardObs}>{item.observacaoAnimal}</Text>
            )}
            {item.gravidade === 'CHAMAR_VETERINARIO' && (
              <Text style={styles.vetAlert}>ALERTA: Necessita avaliacao veterinaria</Text>
            )}

            <View style={styles.controlsRow}>
              <TouchableOpacity style={styles.playBtn} onPress={() => handlePlayPause(item)}>
                <Ionicons
                  name={tocandoId === item.id && !isPaused ? 'pause' : 'play'}
                  size={18}
                  color="#FFF"
                />
                <Text style={styles.controlText}>
                  {tocandoId === item.id && !isPaused ? 'Pausar' : 'Ouvir'}
                </Text>
              </TouchableOpacity>

              {tocandoId === item.id && (
                <TouchableOpacity style={styles.stopBtn} onPress={handleStopAudio}>
                  <Ionicons name="stop" size={18} color="#FFF" />
                </TouchableOpacity>
              )}

              <TouchableOpacity style={styles.iconBtn} onPress={() => abrirModalEdicao(item)}>
                <Ionicons name="pencil" size={18} color="#2B6CB0" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn} onPress={() => handleExcluir(item)}>
                <Ionicons name="trash" size={18} color="#C53030" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={editModalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Renomear / Editar Anotacao</Text>
            <TextInput style={styles.input} value={editTitulo} onChangeText={setEditTitulo} />
            <TextInput style={styles.input} value={editObs} onChangeText={setEditObs} />
            <View style={styles.row}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditModalVisible(false)}>
                <Text>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={salvarEdicao}>
                <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8', padding: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1B4332', marginTop: 10 },
  headerSub: { fontSize: 13, color: '#52796F', marginBottom: 12 },
  formCard: { backgroundColor: '#FFF', padding: 12, borderRadius: 12, marginBottom: 14, elevation: 2 },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E0',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  gravidadeRow: { flexDirection: 'row', gap: 6, marginBottom: 10 },
  gravBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#EDF2F7',
    alignItems: 'center',
  },
  gravBtnAtivo: { backgroundColor: '#2D6A4F' },
  gravText: { fontSize: 12, fontWeight: '600', color: '#2D3748' },
  actionRow: { flexDirection: 'row', gap: 10 },
  recordBtn: {
    flex: 2,
    flexDirection: 'row',
    backgroundColor: '#2D6A4F',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  stopRecordBtn: {
    flex: 2,
    flexDirection: 'row',
    backgroundColor: '#C53030',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  importBtn: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#D8F3DC',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  importBtnText: { color: '#1B4332', fontWeight: 'bold' },
  audioCard: { backgroundColor: '#FFF', padding: 12, borderRadius: 10, marginBottom: 10, elevation: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#1A202C', flex: 1 },
  cardDate: { fontSize: 11, color: '#718096' },
  cardObs: { fontSize: 13, color: '#4A5568', marginTop: 4 },
  vetAlert: { fontSize: 12, color: '#C53030', fontWeight: 'bold', marginTop: 4 },
  controlsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 8 },
  playBtn: {
    flexDirection: 'row',
    backgroundColor: '#1B4332',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    gap: 4,
  },
  stopBtn: { backgroundColor: '#718096', padding: 6, borderRadius: 6 },
  controlText: { color: '#FFF', fontSize: 13, fontWeight: '600' },
  iconBtn: { padding: 6, backgroundColor: '#EDF2F7', borderRadius: 6 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: '#FFF', padding: 16, borderRadius: 12 },
  modalTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 10 },
  cancelBtn: { padding: 10 },
  saveBtn: { backgroundColor: '#2D6A4F', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
});
