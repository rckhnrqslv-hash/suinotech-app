import * as SQLite from 'expo-sqlite';

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (dbInstance) {
    return dbInstance;
  }
  dbInstance = await SQLite.openDatabaseAsync('suinotech_seguro.db');
  await inicializarTabelas(dbInstance);
  return dbInstance;
}

async function inicializarTabelas(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS registros_audio_saude (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      observacaoAnimal TEXT,
      gravidade TEXT NOT NULL,
      caminho_do_arquivo TEXT NOT NULL,
      data TEXT NOT NULL
    );
  `);
}
