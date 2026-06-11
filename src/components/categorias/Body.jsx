import { View, StyleSheet } from "react-native"
import Categorias from "./Categorias"

export default function Body({ categorias }) {
  return (
    <View style={styles.body}>
      {categorias.map((categoria) => (
        <Categorias
          key={categoria.id}
          idCategoria={categoria.id}
          nameCategoria={categoria.nombre}
          ordenCategoria={categoria.orden}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  body: {
    gap: 8,
  },
})