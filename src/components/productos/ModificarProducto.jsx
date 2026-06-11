import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { modificarProducto } from "../../services/productosService"
import { globalStyles } from "../../styles/globalStyles"

const obtenerIdProducto = (producto) =>
  producto.id ?? producto.id_producto ?? producto.producto_id ?? producto.idProduct

export default function ModificarProducto({
  producto,
  setProductos,
  onProductoModificado,
  onCancelar,
}) {
  const idProducto = obtenerIdProducto(producto)
  const nombreProducto = producto.nombre ?? producto.name ?? ""
  const precioProducto = producto.precio ?? producto.price ?? ""

  const [nombreProductoModificado, setNombreProductoModificado] =
    useState(nombreProducto)

  const [precioProductoModificado, setPrecioProductoModificado] = useState(
    String(precioProducto)
  )

  const [guardando, setGuardando] = useState(false)

  async function guardarCambios() {
    const nombre = nombreProductoModificado.trim()
    const precio = parseFloat(String(precioProductoModificado).replace(",", "."))

    if (!nombre || isNaN(precio) || precio <= 0 || guardando) return

    try {
      setGuardando(true)

      const datosProducto = await modificarProducto(idProducto, {
        nombre,
        precio,
        orden: producto.orden,
      })

      setProductos((productosActuales) =>
        productosActuales.map((prod) =>
          obtenerIdProducto(prod) === idProducto
            ? {
                ...prod,
                id:
                  datosProducto.id ??
                  datosProducto.id_producto ??
                  datosProducto.producto_id ??
                  datosProducto.idProduct ??
                  idProducto,
                nombre: datosProducto.nombre ?? datosProducto.name ?? nombre,
                precio: datosProducto.precio ?? datosProducto.price ?? precio,
                orden: datosProducto.orden ?? prod.orden,
              }
            : prod
        )
      )

      if (onProductoModificado) {
        onProductoModificado()
      }
    } catch (error) {
      console.log("Error al modificar producto:", error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <View style={styles.formulario}>
      <TextInput
        style={globalStyles.input}
        value={nombreProductoModificado}
        onChangeText={setNombreProductoModificado}
        placeholder="Nombre del producto"
        placeholderTextColor="#777"
      />

      <TextInput
        style={globalStyles.input}
        value={precioProductoModificado}
        onChangeText={setPrecioProductoModificado}
        placeholder="Precio"
        placeholderTextColor="#777"
        keyboardType="decimal-pad"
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
    marginTop: 8,
    gap: 8,
  },

  botones: {
    flexDirection: "row",
    gap: 8,
  },
})