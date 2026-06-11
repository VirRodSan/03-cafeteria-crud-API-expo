import { View, StyleSheet } from "react-native"
import Categorias from "../categorias/Categorias"
import {
  obtenerIdCategoria,
  obtenerNombreCategoria,
} from "../../utils/normalizadores"

export default function Body({ categorias, setCategorias, modoEdicion }) {
  return (
    
    <View style={styles.body}>
      {categorias.map((categoria, index) => {
        const idCategoria = obtenerIdCategoria(categoria)

        return (
          <Categorias
            key={idCategoria ?? `categoria-${index}`}
            idCategoria={idCategoria}
            nameCategoria={obtenerNombreCategoria(categoria)}
            ordenCategoria={categoria.orden}
            setCategorias={setCategorias}
            modoEdicion={modoEdicion}
          />
          
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  body: {
    gap: 8,
  },
})
