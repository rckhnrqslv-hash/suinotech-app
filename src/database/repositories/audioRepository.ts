import { sanitizeInput } from '../../core/security/sanitizer';
import { RegistroAudioSaude } from '../../types';
import { getDatabase } from '../sqliteConnection';

export const AudioRepository = {
  async criar(
    titulo: string,
    observacaoAnimal: string,
    gravidade: 'NORMAL' | 'ATENCAO' | 'CHAMAR_VETERINARIO',
    caminhoArquivo: string
  ): Promise<number> {
    const db = await getDatabase();
    const tituloLimpo = sanitizeInput(titulo, 80) || 'Nota de Áudio sem título';
    const obsLimpa = sanitizeInput(observacaoAnimal, 300);
    const dataAtual = new Date().toLocaleString('pt-BR');

    // Uso estrito de Prepared Statements (?) contra SQL Injection
    const result = await db.runAsync(
      'INSERT INTO registros_audio_saude (titulo, observacaoAnimal, gravidade, caminho_do_arquivo, data) VALUES (?, ?, ?, ?, ?)',
      [tituloLimpo, obsLimpa, gravidade, caminhoArquivo, dataAtual]
    );
    return result.lastInsertRowId;
  },

  async listarTodos(): Promise<RegistroAudioSaude[]> {
    const db = await getDatabase();
    return await db.getAllAsync<RegistroAudioSaude>(
      'SELECT * FROM registros_audio_saude ORDER BY id DESC'
    );
  },

  async atualizarTitulo(id: number, novoTitulo: string, novaObs: string): Promise<void> {
    const db = await getDatabase();
    const tituloLimpo = sanitizeInput(novoTitulo, 80);
    const obsLimpa = sanitizeInput(novaObs, 300);
    if (!tituloLimpo) return;

    await db.runAsync(
      'UPDATE registros_audio_saude SET titulo = ?, observacaoAnimal = ? WHERE id = ?',
      [tituloLimpo, obsLimpa, id]
    );
  },

  async excluir(id: number): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM registros_audio_saude WHERE id = ?', [id]);
  },
};
