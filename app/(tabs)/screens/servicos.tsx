import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function ServicosPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🛁 Serviços Disponíveis</Text>

      <Text style={styles.item}>• Banho Completo</Text>
      <Text style={styles.item}>• Tosa Higiênica</Text>
      <Text style={styles.item}>• Corte de Unhas</Text>
      <Text style={styles.item}>• Limpeza de Orelhas</Text>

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
  item: { fontSize: 18, marginBottom: 10 },
  botao: {
    marginTop: 30,
    backgroundColor: "#00856F",
    padding: 16,
    borderRadius: 10,
    width: "70%",
  },
  textoBotao: {
    color: "white",
    textAlign: "center",
    fontSize: 18
  }
});
