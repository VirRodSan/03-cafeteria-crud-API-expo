import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { API_CATEGORIAS, USUARIO_ID } from "../../constants/api"
import { globalStyles } from "../../styles/globalStyles"

export default function InsertarCategoria({ setCategorias }) {
  const [nuevaCategoria, setNuevaCategoria] = useState("")
  const [guardando, setGuardando] = useState(false)

  async function incluirCategoria() {
    const nombre = nuevaCategoria.trim()

    if (!nombre || guardando) return

    try {
      setGuardando(true)

      const respuesta = await fetch(API_CATEGORIAS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          usuario_id: USUARIO_ID,
          nombre,
        }),
      })

      if (!respuesta.ok) {
        console.log("Error al insertar la categoría")
        return
      }

      const categoriaCreada = await respuesta.json()
      const datosCategoria = categoriaCreada.data || {}

      const categoria = {
        id:
            datosCategoria.id ??
            datosCategoria.id_categoria ??
            datosCategoria.categoria_id ??
            datosCategoria.idCategoria ??
            Date.now(),
        nombre:
            datosCategoria.nombre ??
            datosCategoria.nameCategoria ??
            nombre,
        usuario_id: datosCategoria.usuario_id ?? USUARIO_ID,
        orden: datosCategoria.orden,
        }
      setCategorias((categoriasActuales) => [
        ...categoriasActuales,
        categoria,
      ])

      setNuevaCategoria("")
    } catch (error) {
      console.log("Error al insertar categoría:", error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <View style={styles.formulario}>
      <TextInput
        style={globalStyles.input}
        placeholder="Categoría..."
        placeholderTextColor="#777"
        value={nuevaCategoria}
        onChangeText={setNuevaCategoria}
      />

      <Pressable
        style={globalStyles.boton}
        onPress={incluirCategoria}
        disabled={guardando}
      >
        <Text style={globalStyles.textoBoton}>
          {guardando ? "Guardando..." : "Añadir categoría"}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: {
    width: "100%",
    marginTop: 12,
    gap: 8,
  },
})