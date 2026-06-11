import { useEffect, useState } from "react"
import { StyleSheet, Text } from "react-native"
import {SafeAreaView,SafeAreaProvider} from "react-native-safe-area-context"
import { colors } from "./src/styles/colors"
import { globalStyles } from "./src/styles/globalStyles"
import { API_CATEGORIAS, USUARIO_ID } from "./src/constants/api"
import Contenedor from "./src/components/layout/Contenedor"

export default function App() {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargarCategorias() {
      try {
        const respuesta = await fetch(
          `${API_CATEGORIAS}?usuario_id=${USUARIO_ID}`
        )

        if (!respuesta.ok) {
          throw new Error("Error al obtener las categorías")
        }

        const data = await respuesta.json()
        setCategorias(Array.isArray(data.data) ? data.data : [])
      } catch (error) {
        console.log("Error al cargar categorías:", error)
        setError("No se pudieron cargar las categorías")
      } finally {
        setCargando(false)
      }
    }

    cargarCategorias()
  }, [])

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.fondo}>
        {cargando && <Text style={globalStyles.mensaje}>Cargando carta...</Text>}

        {error && <Text style={globalStyles.error}>{error}</Text>}

        {!cargando && !error && (
          <Contenedor categorias={categorias} setCategorias={setCategorias} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: colors.fondo,
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },
})