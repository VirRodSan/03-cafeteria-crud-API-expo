import { View, StyleSheet } from "react-native"
import Categorias from "../categorias/Categorias"

const obtenerIdCategoria = (categoria) =>
  categoria.id ??
  categoria.id_categoria ??
  categoria.categoria_id ??
  categoria.idCategoria

export default function Body({ categorias, setCategorias, modoEdicion }) {
  return (
    
    <View style={styles.body}>
      {categorias.map((categoria, index) => {
        const idCategoria = obtenerIdCategoria(categoria)

        return (
          <Categorias
            key={idCategoria ?? `categoria-${index}`}
            idCategoria={idCategoria}
            nameCategoria={categoria.nombre ?? categoria.nameCategoria}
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