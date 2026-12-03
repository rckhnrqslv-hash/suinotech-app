import { Audio } from 'expo-av';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';

const SANDBOX_AUDIO_DIR = `${FileSystem.documentDirectory}audios_seguros/`;

async function garantirDiretorioSandbox(): Promise<void> {
  const dirInfo = await FileSystem.getInfoAsync(SANDBOX_AUDIO_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(SANDBOX_AUDIO_DIR, { intermediates: true });
  }
}

export const AudioService = {
  async solicitarPermissaoMicrofone(): Promise<boolean> {
    const { status } = await Audio.requestPermissionsAsync();
    return status === 'granted';
  },

  async iniciarGravacao(): Promise<Audio.Recording | null> {
    const permitido = await this.solicitarPermissaoMicrofone();
    if (!permitido) {
      throw new Error('Permissão de microfone negada pelo usuário.');
    }

    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    const { recording } = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY
    );
    return recording;
  },

  async pararESalvarGravacao(recording: Audio.Recording): Promise<string> {
    await recording.stopAndUnloadAsync();
    await Audio.setAudioModeAsync({ allowsRecordingIOS: false });

    const uriTemporaria = recording.getURI();
    if (!uriTemporaria) throw new Error('Falha ao obter arquivo de áudio.');

    await garantirDiretorioSandbox();
    const nomeSeguro = `audio_${Date.now()}.m4a`;
    const destinoSandbox = `${SANDBOX_AUDIO_DIR}${nomeSeguro}`;

    await FileSystem.moveAsync({
      from: uriTemporaria,
      to: destinoSandbox,
    });

    return destinoSandbox;
  },

  async importarAudioExterno(): Promise<{ uri: string; nomeOriginal: string } | null> {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'audio/*',
      copyToCacheDirectory: true,
    });

    if (result.canceled || !result.assets || result.assets.length === 0) {
      return null;
    }

    const asset = result.assets[0];
    await garantirDiretorioSandbox();
    const extensao = asset.name.split('.').pop() || 'mp3';
    const destinoSandbox = `${SANDBOX_AUDIO_DIR}import_${Date.now()}.${extensao}`;

    await FileSystem.copyAsync({
      from: asset.uri,
      to: destinoSandbox,
    });

    return { uri: destinoSandbox, nomeOriginal: asset.name };
  },

  async excluirArquivoFisico(caminho: string): Promise<void> {
    const info = await FileSystem.getInfoAsync(caminho);
    if (info.exists) {
      await FileSystem.deleteAsync(caminho, { idempotent: true });
    }
  },
};
