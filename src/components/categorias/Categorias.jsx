import { useEffect, useState } from "react"
import { View, Text, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import { API_PRODUCTOS, USUARIO_ID } from "../../constants/api"
import Producto from "../productos/Producto"

export default function Categorias({ idCategoria, nameCategoria }) {
  const [productos, setProductos] = useState([])
  const [cargandoProductos, setCargandoProductos] = useState(true)
  const [errorProductos, setErrorProductos] = useState(null)

  useEffect(() => {
    async function cargarProductos() {
      try {
        const respuesta = await fetch(
          `${API_PRODUCTOS}${idCategoria}?usuario_id=${USUARIO_ID}`
        )

        if (!respuesta.ok) {
          throw new Error("Error al obtener los productos")
        }

        const data = await respuesta.json()
        setProductos(Array.isArray(data.data) ? data.data : [])
      } catch (error) {
        console.log("Error al cargar productos:", error)
        setErrorProductos("No se pudieron cargar los productos")
      } finally {
        setCargandoProductos(false)
      }
    }

    cargarProductos()
  }, [idCategoria])

  return (
    <View style={styles.categoria}>
      <Text style={styles.tituloCategoria}>{nameCategoria}</Text>

      {cargandoProductos && (
        <Text style={styles.mensajeProductos}>Cargando productos...</Text>
      )}

      {errorProductos && (
        <Text style={styles.errorProductos}>{errorProductos}</Text>
      )}

      {!cargandoProductos &&
        !errorProductos &&
        productos.map((producto, index) => (
          <Producto
            key={producto.id ?? producto.id_producto ?? index}
            producto={producto}
          />
        ))}
    </View>
  )
}

const styles = StyleSheet.create({
  categoria: {
    marginBottom: 20,
  },

  tituloCategoria: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.texto,
    marginBottom: 8,
  },

  mensajeProductos: {
    color: colors.texto,
    textAlign: "center",
    fontSize: 14,
  },

  errorProductos: {
    color: colors.error,
    textAlign: "center",
    fontSize: 14,
  },
})