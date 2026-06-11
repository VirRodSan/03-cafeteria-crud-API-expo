import { useEffect, useState } from "react"
import { View, Text, StyleSheet, Pressable } from "react-native"
import { Feather } from "@expo/vector-icons"
import { colors } from "../../styles/colors"
import { API_PRODUCTOS, USUARIO_ID } from "../../constants/api"
import Producto from "../productos/Producto"
import ModificarCategoria from "./ModificarCategoria"

export default function Categorias({
  idCategoria,
  nameCategoria,
  ordenCategoria,
  setCategorias,
}) {
  const [productos, setProductos] = useState([])
  const [cargandoProductos, setCargandoProductos] = useState(true)
  const [errorProductos, setErrorProductos] = useState(null)
  const [mostrarModificarCategoria, setMostrarModificarCategoria] =
    useState(false)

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

  const categoriaActual = {
    id: idCategoria,
    nombre: nameCategoria,
    orden: ordenCategoria,
  }

  return (
    <View style={styles.categoria}>
      <View style={styles.cabeceraCategoria}>
        <Text style={styles.tituloCategoria}>{nameCategoria}</Text>

        <View style={styles.acciones}>
          <Pressable style={styles.botonIcono}>
            <Feather name="trash-2" size={20} color={colors.texto} />
          </Pressable>

          <Pressable
            style={styles.botonIcono}
            onPress={() =>
              setMostrarModificarCategoria(!mostrarModificarCategoria)
            }
          >
            <Feather name="edit-2" size={20} color={colors.texto} />
          </Pressable>
        </View>
      </View>

      {mostrarModificarCategoria && (
        <ModificarCategoria
          categoria={categoriaActual}
          setCategorias={setCategorias}
          onCancelar={() => setMostrarModificarCategoria(false)}
        />
      )}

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

  cabeceraCategoria: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  tituloCategoria: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.texto,
    flex: 1,
  },

  acciones: {
    flexDirection: "row",
    gap: 8,
  },

  botonIcono: {
    padding: 6,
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