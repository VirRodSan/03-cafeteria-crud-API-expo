import { SafeAreaView, StyleSheet } from "react-native"
import { colors } from "./src/styles/colors"
import Contenedor from "./src/components/layout/Contenedor"

export default function App() {
  return (
    <SafeAreaView style={styles.fondo}>
      <Contenedor />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: colors.fondo,
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },
})