import { View, Text, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import InsertarCategoria from "../categorias/InsertarCategoria"

export default function Header({setCategorias}) {
  return (
    <View style={styles.header}>
      <Text style={styles.titulo}>CAMPER CAFE</Text>
      <Text style={styles.subtitulo}>Est. 2020</Text>

      <InsertarCategoria setCategorias={setCategorias} />
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
  },

  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.texto,
  },

  subtitulo: {
    fontSize: 16,
    fontStyle: "italic",
    marginTop: 4,
    color: colors.texto,
  },
})