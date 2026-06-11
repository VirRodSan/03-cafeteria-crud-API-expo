import { View, Text, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export default function Producto({ producto }) {
  const nombreProducto = producto.nombre ?? producto.name
  const precioProducto = producto.precio ?? producto.price

  return (
    <View style={styles.producto}>
      <Text style={styles.nombre}>{nombreProducto}</Text>
      <Text style={styles.precio}>{precioProducto} €</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  producto: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#d6c19a",
    paddingVertical: 6,
  },

  nombre: {
    color: colors.texto,
    fontSize: 16,
    flex: 1,
  },

  precio: {
    color: colors.texto,
    fontSize: 16,
    marginLeft: 12,
  },
})