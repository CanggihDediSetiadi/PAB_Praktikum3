import React from "react";
import { Modal as RNModal, View, Text, Image, StyleSheet } from "react-native";
import Button from "./button"; // Pastikan path relatif dari Components

const Modal = ({ visible, onClose, item, title, children }) => {
  console.log("Modal loaded"); // Debugging
  return (
    <RNModal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.header}>
            <Text style={styles.headerText}>
              {title || (item ? "News Detail" : "Modal")}
            </Text>
            <Button text="X" onPress={onClose} />
          </View>
          <View style={styles.content}>
            {item ? (
              <>
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                  resizeMode="cover"
                />
                <Text style={styles.text}>{item.title}</Text>
              </>
            ) : (
              children
            )}
          </View>
        </View>
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalView: {
    backgroundColor: "#222222",
    borderRadius: 10,
    padding: 30,
    width: "90%",
    maxHeight: "80%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#444",
    paddingBottom: 10,
  },
  headerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  content: { padding: 10 },
  image: {
    height: 200,
    width: "100%",
    borderRadius: 10,
    marginBottom: 10,
  },
  text: { fontSize: 16, fontWeight: "500", color: "#fff" },
});

export default Modal;
