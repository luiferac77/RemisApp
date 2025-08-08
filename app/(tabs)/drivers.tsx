import ModalDriver from '@/components/ModalDriver';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useModal } from "../../context/ModalContext";


export default function driversHome(){

    const { openModal } = useModal();

    const [items, setItems] = useState([]);
      // Lista de prueba (estática, simula datos reales)
    const ejemploDatos = [
  { id: '1', nombre: 'Juan Pérez', dni: '12345678' },
  { id: '2', nombre: 'Ana Gómez', dni: '87654321' },
  { id: '3', nombre: 'Carlos Martínez', dni: '11223344' },
  { id: '4', nombre: 'María López', dni: '55667788' },
  { id: '5', nombre: 'Lucía Fernández', dni: '99887766' },
  { id: '6', nombre: 'Pedro Sánchez', dni: '44332211' },
  { id: '7', nombre: 'Nombre Largo de Prueba para Scroll', dni: '99999999' },
  { id: '8', nombre: 'Otro Nombre Muy Largo Que Debería Verse Bien', dni: '88888888' },
];

    //carga los items
    useEffect(() => {
    // Simulamos carga de datos
    setItems(ejemploDatos);
    }, []);

   
    return (
        <View style={styles.container}>

            <FlatList 
              data={items}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => 
              (
                <View style={styles.itemCard}>
                  <View style={styles.row}>
                
                    {/* Círculo como avatar (por ahora vacío) */}
                    <View style={styles.circle} />

                    {/* Nombre y DNI */}
                      <View style={styles.textContainer}>
                        <Text style={styles.nombre}>{item.nombre}</Text>
                        <Text style={styles.dni}>DNI {item.dni}</Text>
                      </View>

                  </View>
                </View>
              )}
            />

            
            {/* Botón flotante */}
            <TouchableOpacity
              style={styles.fab}
              onPress={openModal}
            >
            <Ionicons name="add" size={30} color="white" />
          </TouchableOpacity>

          {/* Formulario modal*/}    
          <ModalDriver />

    </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    paddingTop: 20,
    paddingHorizontal: 16,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  itemCard: {
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#dcdcdc', // color gris claro para simular "avatar vacío"
    marginRight: 12,
  },
  textContainer: {
    flexDirection: 'column',
  },
  nombre: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dni: {
    fontSize: 14,
    color: '#555',
  },

  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#007AFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});