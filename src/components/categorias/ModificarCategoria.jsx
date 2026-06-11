import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { modificarCategoria } from "../../services/categoriasService"
import { globalStyles } from "../../styles/globalStyles"

export default function ModificarCategoria({
  categoria,
  setCategorias,
  onCategoriaModificada,
  onCancelar,
}) {
  const [nombreCategoria, setNombreCategoria] = useState(
    categoria.nombre ?? categoria.nameCategoria ?? ""
  )
  const [guardando, setGuardando] = useState(false)

  async function guardarCambios() {
    const nombre = nombreCategoria.trim()

    if (!nombre || guardando) return

    try {
      setGuardando(true)

      const datosCategoria = await modificarCategoria(categoria.id, {
        nombre,
        orden: categoria.orden,
      })

      setCategorias((categoriasActuales) =>
        categoriasActuales.map((cat) =>
          cat.id === categoria.id
            ? {
                ...cat,
                id:
                  datosCategoria.id ??
                  datosCategoria.id_categoria ??
                  datosCategoria.categoria_id ??
                  datosCategoria.idCategoria ??
                  categoria.id,
                nombre:
                  datosCategoria.nombre ??
                  datosCategoria.nameCategoria ??
                  nombre,
                orden: datosCategoria.orden ?? cat.orden,
              }
            : cat
        )
      )

      if (onCategoriaModificada) {
        onCategoriaModificada()
      }
    } catch (error) {
      console.log("Error al modificar categoría:", error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <View style={styles.formulario}>
      <TextInput
        style={globalStyles.input}
        value={nombreCategoria}
        onChangeText={setNombreCategoria}
        placeholder="Nombre de categoría"
        placeholderTextColor="#777"
      />

      <View style={styles.botones}>
        <Pressable
          style={globalStyles.boton}
          onPress={guardarCambios}
          disabled={guardando}
        >
          <Text style={globalStyles.textoBoton}>
            {guardando ? "Guardando..." : "Guardar"}
          </Text>
        </Pressable>

        <Pressable style={globalStyles.boton} onPress={onCancelar}>
          <Text style={globalStyles.textoBoton}>Cancelar</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: {
    marginTop: 10,
    gap: 8,
  },

  botones: {
    flexDirection: "row",
    gap: 8,
  },
})