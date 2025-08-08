// database/database.ts
import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabase('drivers.db');

export const testConnection = () => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT 1;',
      [],
      () => alert('✅ Conectado a SQLite'),
      (_, error) => {
        alert('❌ Error al conectar: ' + error.message);
        return true;
      }
    );
  });
};
