import { View, Text, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export default function Categorias({ nameCategoria }) {
  return (
    <View style={styles.categoria}>
      <Text style={styles.tituloCategoria}>{nameCategoria}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  categoria: {
    marginBottom: 12,
  },

  tituloCategoria: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.texto,
  },
})