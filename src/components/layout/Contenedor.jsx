import { View, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import Header from "./Header"
import Spacer from "./Spacer"
import Footer from "./Footer"
import Body from "../categorias/Body"

export default function Contenedor({categorias, setCategorias}) {
  return (
    <View style={styles.contenedor}>
      <Header setCategorias={setCategorias}/>

      <Spacer />

      <Body categorias={categorias} setCategorias={setCategorias} />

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