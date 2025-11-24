import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function PerfilPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>👤 Perfil do Tutor</Text>

      <Text style={styles.item}>Nome: Professora Dalvana</Text>
      <Text style={styles.item}>Pet: Thor 🐶</Text>

      <TouchableOpacity 
        style={styles.botao}
        onPress={() => router.back()}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, alignItems: "center" },
  titulo: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  item: { fontSize: 18, marginBottom: 12 },
  botao: {
    marginTop: 30,
    backgroundColor: "#00856F",
    padding: 16,
    borderRadius: 10,
    width: "70%"
  },
  textoBotao: {
    color: "white",
    textAlign: "center",
    fontSize: 18
  }
});
