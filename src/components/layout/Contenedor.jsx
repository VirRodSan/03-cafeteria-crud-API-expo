import { View, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import Header from "./Header"
import Spacer from "./Spacer"
import Footer from "./Footer"
import Body from "./Body"
import { useState } from "react"

export default function Contenedor({categorias, setCategorias}) {
  const [modoEdicion, setModoEdicion] = useState(false) 

  return (
    <View style={styles.contenedor}>
      <Header 
        modoEdicion={modoEdicion}
        onCambiarModo={()=>setModoEdicion(!modoEdicion)}
        setCategorias={setCategorias}/>
      <Spacer />

      <Body 
        categorias={categorias} 
        setCategorias={setCategorias}
        modoEdicion= {modoEdicion} />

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