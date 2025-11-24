// Importa componentes básicos do React Native
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// Importa o objeto router para navegar entre telas
import { router } from "expo-router";

export default function HomePage() {
  return (
    // View principal que envolve todo o conteúdo da tela
    <View style={styles.container}>  

      {/* Título da tela */}
      <Text style={styles.titulo}>🐾 Bem-vindo ao Banho & Tosa</Text>

      {/* Botão para ir para a tela Agendar */}
      <TouchableOpacity 
        style={styles.botao}
        onPress={() => router.push("/screens/agendar")}
      >
        <Text style={styles.textoBotao}>Agendar Banho</Text>
      </TouchableOpacity>

      {/* Botão para ir para a tela Serviços */}
      <TouchableOpacity 
        style={styles.botao}
        onPress={() => router.push("/screens/servicos")}
      >
        <Text style={styles.textoBotao}>Ver Serviços</Text>
      </TouchableOpacity>

      {/* Botão para ir para a tela Perfil */}
      <TouchableOpacity 
        style={styles.botao}
        onPress={() => router.push("/screens/perfil")}
      >
        <Text style={styles.textoBotao}>Meu Perfil</Text>
      </TouchableOpacity>

    </View>
  );
}

// Estilos usados na tela
const styles = StyleSheet.create({
  container: {
    flex: 1,                      // Ocupa toda a tela
    justifyContent: "center",     // Centraliza verticalmente
    alignItems: "center",         // Centraliza horizontalmente
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 40,
  },
  botao: {
    backgroundColor: "#00856F",
    padding: 16,
    borderRadius: 10,
    width: "80%",
    marginBottom: 15,
  },
  textoBotao: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
  }
});
