// Importa o Slot, que representa o local onde as telas serão carregadas
import { Slot } from "expo-router";

// Componente que envolve todo o aplicativo
export default function RootLayout() {
  // O Slot é onde cada tela (page) aparecerá
  return <Slot />;
}
