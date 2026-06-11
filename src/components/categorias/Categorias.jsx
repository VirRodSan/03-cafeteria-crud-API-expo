import { useEffect, useState } from "react"
import { View, Text, StyleSheet, Pressable } from "react-native"
import { Feather } from "@expo/vector-icons"
import { colors } from "../../styles/colors"
import {eliminarCategoria} from "../../services/categoriasService"
import { obtenerProductosPorCategoria } from "../../services/productosService"
import Producto from "../productos/Producto"
import InsertarProducto from "../productos/InsertarProducto"
import ModificarCategoria from "./ModificarCategoria"

export default function Categorias({
  idCategoria,
  nameCategoria,
  ordenCategoria,
  setCategorias,
  modoEdicion
}) {
  const [productos, setProductos] = useState([])
  const [cargandoProductos, setCargandoProductos] = useState(true)
  const [errorProductos, setErrorProductos] = useState(null)
  const [mostrarModificarCategoria, setMostrarModificarCategoria] =
    useState(false)
  const [mostrarInsertarProducto, setMostrarInsertarProducto] = useState(false)
  const [eliminandoCategoria, setEliminandoCategoria] = useState(false)

  useEffect(() => {
    async function cargarProductos() {
      try {
        const productosApi = await obtenerProductosPorCategoria(idCategoria)
        setProductos(productosApi)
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

  async function borrarCategoria() {
    if (!idCategoria || eliminandoCategoria) return

    try {
      setEliminandoCategoria(true)

      await eliminarCategoria(idCategoria)

      setCategorias((categoriasActuales) =>
        categoriasActuales.filter((cat) => {
          const id =
            cat.id ?? cat.id_categoria ?? cat.categoria_id ?? cat.idCategoria

          return id !== idCategoria
        })
      )
    } catch (error) {
      console.log("Error al eliminar categoría:", error)
    } finally {
      setEliminandoCategoria(false)
    }
  }

  return (
    <View style={styles.categoria}>
      <View style={styles.cabeceraCategoria}>
        <Text style={styles.tituloCategoria}>{nameCategoria}</Text>
        {modoEdicion && (
          <View style={styles.acciones}>
            <Pressable
              style={styles.botonIcono}
              onPress={borrarCategoria}
              disabled={eliminandoCategoria}
            >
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

            <Pressable
              style={styles.botonIcono}
              onPress={() =>
                setMostrarInsertarProducto(!mostrarInsertarProducto)
              }
            >
              <Feather name="plus" size={20} color={colors.texto} />
            </Pressable>
          </View>
        )}
      </View>

      {modoEdicion && mostrarModificarCategoria && (
        <ModificarCategoria
          categoria={categoriaActual}
          setCategorias={setCategorias}
          onCategoriaModificada={() => setMostrarModificarCategoria(false)}
          onCancelar={() => setMostrarModificarCategoria(false)}
        />
      )}

      {modoEdicion && mostrarInsertarProducto && (
        <InsertarProducto
          idCategoria={idCategoria}
          ordenProducto={productos.length + 1}
          setProductos={setProductos}
          onProductoInsertado={() => setMostrarInsertarProducto(false)}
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
            key={
              producto.id ??
              producto.id_producto ??
              producto.producto_id ??
              producto.idProduct ??
              `producto-${index}`
            }
            producto={producto}
            setProductos={setProductos}
            modoEdicion={modoEdicion}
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