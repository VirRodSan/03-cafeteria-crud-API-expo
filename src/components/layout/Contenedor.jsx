import { View, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import Header from "./Header"
import Spacer from "./Spacer"
import Footer from "./Footer"

export default function Contenedor() {
  return (
    <View style={styles.contenedor}>
      <Header />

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