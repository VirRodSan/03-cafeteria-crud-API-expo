export const obtenerIdCategoria = (categoria = {}) =>
  categoria.id ??
  categoria.id_categoria ??
  categoria.categoria_id ??
  categoria.idCategoria

export const obtenerNombreCategoria = (categoria = {}) =>
  categoria.nombre ?? categoria.nameCategoria ?? ""

export const obtenerIdProducto = (producto = {}) =>
  producto.id ??
  producto.id_producto ??
  producto.producto_id ??
  producto.idProduct

export const obtenerNombreProducto = (producto = {}) =>
  producto.nombre ?? producto.name ?? ""

export const obtenerPrecioProducto = (producto = {}) =>
  producto.precio ?? producto.price ?? ""
