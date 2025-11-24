import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function IndexPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bem-vindo ao Banho & Tosa</Text>

      <Link href="/(tabs)/screens/home">
        Ir para o App →
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  titulo: { fontSize: 28, marginBottom: 20 }
});
