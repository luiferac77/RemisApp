import * as SQLite from 'expo-sqlite';
import { Alert } from 'react-native';

const db = SQLite.openDatabase('driversDB');

export const initDatabase = () => {
  db.transaction(tx => {
    // Tabla CHOFERES
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS drivers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstname TEXT NOT NULL,
        lastname TEXT NOT NULL,
        dni TEXT UNIQUE NOT NULL,
        patent TEXT NOT NULL,
        number_driver TEXT NOT NULL
      );`
    );

    // Tabla VIAJES con relación a CHOFERES
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS trips (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        driver_id INTEGER NOT NULL,
        trip_date TEXT NOT NULL,
        trip_hour TEXT NOT NULL,
        FOREIGN KEY (driver_id) REFERENCES trips(id) ON DELETE CASCADE
      );`
    );

    // Tabla LISTA_VIAJE
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS trip_list (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        driver_id INTEGER NOT NULL,
        list_trip_date TEXT NOT NULL,
        list_trip_hour TEXT NOT NULL, 
        FOREIGN KEY (driver_id) REFERENCES choferes(id) ON DELETE RESTRICT
      );`
    );

  },
  (error) => {
    //console.error("Error creando las tablas:", error);
    Alert.alert("Error", "No se pudo conectar con la base de datos.");
  },
  () => {
    //console.log("Base de datos inicializada correctamente.");
    Alert.alert("Éxito", "Base de datos conectada exitosamente.");
  });
};

export default db;