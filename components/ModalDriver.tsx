import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Modal, StyleSheet, Text, TextInput, View } from "react-native";
import { useModal } from "../context/ModalContext";

interface FormData {
  apellido: string;
  nombre: string;
  dni: string;
  patente: string;
  remis_nro: string;
}

const ModalDriver = () => {
  const { isModalVisible, closeModal } = useModal();
  const { control, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    //await insertChofer(data);
    reset();
    closeModal();
  };

  return (
    <Modal visible={isModalVisible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Nuevo Chofer</Text>

          {["apellido", "nombre", "dni", "patente", "remis_nro"].map((field) => (
            <Controller
              key={field}
              control={control}
              name={field as keyof FormData}
              defaultValue=""
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder={field.toUpperCase()}
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
          ))}

          <View style={styles.buttonRow}>
            <Button title="Cancelar" onPress={closeModal} />
            <Button title="Guardar" onPress={handleSubmit(onSubmit)} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalDriver;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});