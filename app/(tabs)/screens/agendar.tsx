import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function AgendarPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📅 Agendar Banho</Text>

      {/* Botão para voltar para a HOME */}
      <TouchableOpacity 
        style={styles.botao}
        onPress={() => router.back()}  // Volta uma tela
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  titulo: { fontSize: 26, fontWeight: "bold", marginBottom: 40 },
  botao: {
    backgroundColor: "#00856F",
    padding: 16,
    borderRadius: 10,
    width: "70%",
  },
  textoBotao: {
    color: "white",
    fontSize: 18,
    textAlign: "center"
  }
});
