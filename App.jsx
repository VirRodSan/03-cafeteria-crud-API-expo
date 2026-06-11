import { SafeAreaView, Text, StyleSheet } from "react-native"
import { colors } from "./src/styles/colors"

export default function App() {
  return (
    <SafeAreaView style={styles.fondo}>
      <Text style={styles.titulo}>CAMPER CAFE</Text>
      <Text style={styles.subtitulo}>App Expo funcionando</Text>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: colors.fondo,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  titulo: {
    color: colors.textoClaro,
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitulo: {
    color: colors.textoClaro,
    fontSize: 16,
    marginTop: 12,
    textAlign: "center",
  },
})