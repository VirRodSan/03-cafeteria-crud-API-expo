import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { globalStyles } from "../../styles/globalStyles"

export default function ModificarCategoria({ categoria, onCancelar }) {
  const [nombreCategoria, setNombreCategoria] = useState(
    categoria.nombre ?? categoria.nameCategoria ?? ""
  )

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
        <Pressable style={globalStyles.boton}>
          <Text style={globalStyles.textoBoton}>Guardar</Text>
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