import { View, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import Header from "./Header"
import Spacer from "./Spacer"
import Footer from "./Footer"
import Body from "../categorias/Body"

const categoriasPrueba = [
  {
    id: 1,
    nombre: "Coffee",
    orden: 1,
  },
  {
    id: 2,
    nombre: "Desserts",
    orden: 2,
  },
]

export default function Contenedor() {
  return (
    <View style={styles.contenedor}>
      <Header />

      <Spacer />

      <Body categorias={categoriasPrueba} />

      <Spacer />

      <Footer />
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: colors.papel,
    padding: 18,
    borderRadius: 4,
    width: "100%",
  },
})