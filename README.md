# carta-expo

Aplicación móvil desarrollada con **React Native y Expo** para mostrar y administrar la carta de una cafetería.

La aplicación arranca en modo carta normal. Al pulsar **Modificar**, se activa el modo edición, donde aparecen los formularios y botones para crear, modificar y eliminar categorías y productos.

---

## Índice

1. [Descripción del proyecto](#descripción-del-proyecto)
2. [Funcionalidades principales](#funcionalidades-principales)
3. [Modo carta y modo edición](#modo-carta-y-modo-edición)
4. [Tecnologías utilizadas](#tecnologías-utilizadas)
5. [Requisitos previos](#requisitos-previos)
6. [Instalación del proyecto](#instalación-del-proyecto)
7. [Ejecución](#ejecución)
8. [Scripts disponibles](#scripts-disponibles)
9. [Configuración de API](#configuración-de-api)
10. [Estructura principal](#estructura-principal)
11. [Flujo de componentes](#flujo-de-componentes)
12. [Normalizadores](#normalizadores)
13. [Verificación recomendada antes de commit](#verificación-recomendada-antes-de-commit)
14. [Observaciones importantes](#observaciones-importantes)
15. [Trabajo futuro](#trabajo-futuro)

---

## Descripción del proyecto

Este proyecto consiste en una aplicación de cafetería desarrollada con **Expo y React Native**.

Su finalidad es mostrar una carta digital y permitir la administración de sus categorías y productos. La aplicación consume una API remota configurada en el archivo `src/constants/api.js`.

La interfaz está pensada para tener dos formas de uso:

- Una vista normal de carta, orientada a la consulta.
- Una vista de edición, orientada a la administración de categorías y productos.

---

## Funcionalidades principales

La aplicación permite:

- Consultar las categorías de la carta.
- Consultar los productos asociados a cada categoría.
- Cambiar entre modo carta y modo edición.
- Insertar nuevas categorías.
- Modificar categorías existentes.
- Eliminar categorías.
- Insertar productos dentro de una categoría.
- Modificar productos existentes.
- Eliminar productos.
- Consumir datos desde una API remota.
- Normalizar los datos recibidos desde la API para evitar errores por diferencias en los nombres de campos.

---

## Modo carta y modo edición

### Modo carta

Al abrir la aplicación se muestra la carta normal.

En este modo:

- No aparecen formularios.
- No aparecen campos `TextInput`.
- No aparecen botones de crear, modificar o eliminar.
- Solo se muestran las categorías y productos de la carta.

### Modo edición

Al pulsar el botón **Modificar**, se activa el modo edición.

En este modo:

- Aparece el formulario para insertar categorías.
- Aparecen las acciones para modificar y eliminar categorías.
- Aparece la acción para insertar productos dentro de cada categoría.
- Cada producto muestra acciones para modificar o eliminar.

Al pulsar **Ver carta**, la aplicación vuelve al modo de visualización normal.

---

## Tecnologías utilizadas

- React Native
- Expo
- JavaScript
- API REST
- Fetch API
- npm
- Git
- GitHub

---

## Requisitos previos

Antes de ejecutar el proyecto es necesario tener instalado:

- Node.js.
- npm.
- Expo Go en el móvil, si se quiere probar en Android o iOS.
- Conexión a internet para consumir la API remota configurada en `src/constants/api.js`.

---

## Instalación del proyecto

Desde la carpeta donde se quiera guardar el proyecto:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar en la carpeta del proyecto:

```bash
cd carta-expo
```

Instalar las dependencias:

```bash
npm install
```

En Windows PowerShell, si `npm` está bloqueado por la política de ejecución, se puede usar:

```bash
npm.cmd install
```

---

## Ejecución

### Expo Go

Para iniciar el proyecto:

```bash
npm start
```

O en Windows:

```bash
npm.cmd start
```

Después se debe escanear el código QR con la aplicación **Expo Go**.

Es importante que el ordenador y el móvil estén conectados a la misma red.

---

### Web

Para abrir la versión web:

```bash
npm run web
```

O en Windows:

```bash
npm.cmd run web
```

Expo abrirá la versión web en el navegador o mostrará la URL local en la consola.

---

## Scripts disponibles

El proyecto incluye los siguientes comandos:

```bash
npm start
npm run android
npm run ios
npm run web
npm run lint
```

Uso de cada script:

- `npm start`: inicia Expo.
- `npm run android`: ejecuta la aplicación en Android.
- `npm run ios`: ejecuta la aplicación en iOS.
- `npm run web`: ejecuta la aplicación en navegador.
- `npm run lint`: revisa posibles errores de estilo o calidad del código.

---

## Configuración de API

La configuración de la API se encuentra en:

```text
src/constants/api.js
```

Valores principales:

- `USUARIO_ID`: usuario usado para filtrar categorías y productos.
- `API_CATEGORIAS`: endpoint utilizado para consultar, crear, modificar y eliminar categorías.
- `API_PRODUCTOS`: endpoint utilizado para consultar, crear, modificar y eliminar productos.

Si se cambia de API o de usuario, debe revisarse este archivo.

---

## Estructura principal

```text
App.jsx
src/
├── components/
│   ├── layout/
│   │   ├── Contenedor.jsx
│   │   ├── Header.jsx
│   │   ├── Body.jsx
│   │   ├── Footer.jsx
│   │   └── Spacer.jsx
│   ├── categorias/
│   │   ├── Categorias.jsx
│   │   ├── InsertarCategoria.jsx
│   │   └── ModificarCategoria.jsx
│   └── productos/
│       ├── Producto.jsx
│       ├── InsertarProducto.jsx
│       └── ModificarProducto.jsx
├── constants/
│   └── api.js
├── services/
│   ├── categoriasService.js
│   └── productosService.js
├── styles/
│   ├── colors.js
│   └── globalStyles.js
└── utils/
    └── normalizadores.js
```

---

## Flujo de componentes

### App.jsx

Es el punto de entrada principal de la aplicación.

Mantiene el marco general y carga el componente `Contenedor`.

También se encarga de envolver la aplicación en los componentes necesarios para que se visualice correctamente en Expo.

---

### Contenedor.jsx

Es el componente principal de la interfaz.

Sus responsabilidades principales son:

- Cargar las categorías desde la API.
- Guardar el estado de las categorías.
- Controlar los estados de carga y error.
- Gestionar el estado `modoEdicion`.
- Pasar los datos necesarios al resto de componentes.

---

### Header.jsx

Muestra la parte superior de la aplicación.

Incluye:

- Título de la carta.
- Subtítulo o descripción.
- Botón para alternar entre **Modificar** y **Ver carta**.

---

### Body.jsx

Recorre las categorías recibidas y renderiza el componente `Categorias` para cada una de ellas.

También permite mostrar el formulario de inserción de categorías cuando la aplicación está en modo edición.

---

### Categorias.jsx

Gestiona cada categoría individual.

Sus funciones principales son:

- Mostrar el nombre de la categoría.
- Cargar los productos asociados.
- Mostrar los productos de esa categoría.
- Mostrar acciones de edición o eliminación si está activo el modo edición.
- Permitir insertar productos dentro de esa categoría.

---

### Producto.jsx

Muestra la información de cada producto.

En modo carta muestra solo los datos principales, como nombre y precio.

En modo edición muestra también las acciones para modificar o eliminar el producto.

---

## Normalizadores

El archivo:

```text
src/utils/normalizadores.js
```

centraliza la lectura de identificadores, nombres y precios.

Esto es útil porque la API puede devolver campos con distintos nombres.

Por ejemplo, para categorías puede aparecer:

```text
id
id_categoria
categoria_id
idCategoria
```

Para productos puede aparecer:

```text
id
id_producto
producto_id
idProduct
```

Para nombres y precios puede aparecer:

```text
nombre
name
nameCategoria
precio
price
```

El uso de normalizadores evita repetir comprobaciones en todos los componentes y hace que la aplicación sea más resistente ante pequeñas diferencias en la respuesta de la API.

---

## Verificación recomendada antes de commit

Antes de guardar cambios en Git, se recomienda ejecutar:

```bash
npm run lint
```

Después se debe probar manualmente:

- Que la aplicación arranca correctamente en Expo Go.
- Que la aplicación puede abrirse en web.
- Que la vista inicial aparece sin formularios.
- Que el botón **Modificar / Ver carta** funciona.
- Que se pueden insertar categorías.
- Que se pueden modificar categorías.
- Que se pueden eliminar categorías.
- Que se pueden insertar productos.
- Que se pueden modificar productos.
- Que se pueden eliminar productos.

---

## Observaciones importantes

La aplicación depende de que la API remota responda correctamente.

Si la API no está disponible, no se podrán cargar categorías ni productos.

Actualmente no hay variables de entorno configuradas. La configuración principal se realiza desde el archivo:

```text
src/constants/api.js
```

En Windows PowerShell puede ocurrir que `npm` esté bloqueado por la política de ejecución. En ese caso, se puede utilizar `npm.cmd`.

Ejemplo:

```bash
npm.cmd install
npm.cmd start
npm.cmd run web
```

---

## Trabajo futuro

Como posibles mejoras futuras se plantean:

- Añadir imágenes a las categorías.
- Añadir imágenes a los productos.
- Integrar cámara o galería del dispositivo.
- Añadir una pantalla de detalle de producto.
- Mejorar el diseño responsive.
- Añadir validaciones más completas en los formularios.
- Añadir mensajes visuales de éxito o error.
- Mejorar la gestión de errores de la API.
- Añadir autenticación real de usuarios.
- Permitir configurar el usuario desde la interfaz.
- Preparar la aplicación para despliegue o entrega final.

---

## Estado actual

La aplicación incluye:

- Vista de carta.
- Modo edición.
- CRUD de categorías.
- CRUD de productos.
- Conexión con API remota.
- Normalización de datos recibidos.
- Pruebas recomendadas en Expo Go y web.
