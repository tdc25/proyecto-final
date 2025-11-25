const mysql = require('mysql2/promise');
const connection = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Herrera786',
  database: process.env.DB_NAME || 'productos',
  port: Number(process.env.DB_PORT || 3306)
});

// Aquí declaras las funciones de consulta, creación, actualización, etc. usando este connection


// Creamos un "pool" de conexiones para manejar las solicitudes de manera eficiente.
// ¡Recuerda cambiar tus credenciales si son diferentes!


async function obtenerProductos() {
    // La consulta no cambia, ya que queremos todos los datos de los productos.
    const [rows] = await connection.query('SELECT * FROM producto');
    return rows;
}


async function obtenerProductos_proveedor() {
    // La consulta no cambia, ya que queremos todos los datos de los productos.
    const [rows] = await connection.query('SELECT * FROM productos_proveedor');
    return rows;
}

/**
 * Inserta un nuevo producto en la base de datos.
 * @param {object} producto - El objeto con todos los datos del producto a crear.
 * @returns {Promise<object>} 
 * 
 */


// crear producto en proveedor

async function crearProducto(Nombre, Presentacion, Cantidad,Unidad_de_medida,Precio_con_calidad_extra,Precio_con_calidad_primera,Precio_por_unidad,Variacion_precio_dia_anterior, Categoria) {
    const result = await connection.query('INSERT INTO producto VALUES(null,?,?,?,?,?,?,?,?,?)', [Nombre, Presentacion, Cantidad,Unidad_de_medida,Precio_con_calidad_extra,Precio_con_calidad_primera,Precio_por_unidad,Variacion_precio_dia_anterior, Categoria]);
    return result;
}


// crear producto en proveedor

async function crearProducto_proveedor(categoria, nombre, presentacion, precio, proveedor_id) {
   
    const [productoBase] = await connection.query(
        "SELECT Precio_por_unidad FROM producto WHERE Nombre = ? AND Categoria = ? AND Presentacion = ?",
        [nombre, categoria, presentacion]
    );

    if (productoBase.length === 0) {
        throw new Error("El producto no existe en la tabla base 'producto'");
    }

    const precioBase = productoBase[0].Precio_por_unidad;


    const min = precioBase * 0.8;
    const max = precioBase * 1.2;


    if (precio < min || precio > max) {
        throw new Error(
            `El precio ingresado (${precio}) está fuera del rango permitido. 
             Debe estar entre ${min} y ${max} basado en el precio base (${precioBase}).`
        );
    }


    const [result] = await connection.query(
        'INSERT INTO productos_proveedor (categoria, nombre, presentacion, precio, proveedor_id) VALUES (?, ?, ?, ?, ?)',
        [categoria, nombre, presentacion, precio, proveedor_id]
    );

    return result;
}


// eliminr producto proveedor

async function eliminarProducto_proveedor(id) {
    const [result] = await connection.query(
        'DELETE FROM productos_proveedor WHERE id = ?',
        [id]
    );
    return result;
}

// eliminr producto corabasto

async function eliminarProducto(id) {
    const [result] = await connection.query(
        'DELETE FROM producto WHERE id = ?',
        [id]
    );
    return result;
}

async function actualizarProducto(id, Nombre, Presentacion, Cantidad, Unidad_de_medida, Precio_con_calidad_extra, Precio_con_calidad_primera, Precio_por_unidad, Variacion_precio_dia_anterior, Categoria) {
    const [result] = await connection.query(
        `UPDATE producto 
         SET Nombre = ?, Presentacion = ?, Cantidad = ?, Unidad_de_medida = ?, 
             Precio_con_calidad_extra = ?, Precio_con_calidad_primera = ?, 
             Precio_por_unidad = ?, Variacion_precio_dia_anterior = ?, Categoria = ?
         WHERE id = ?`,
        [Nombre, Presentacion, Cantidad, Unidad_de_medida, Precio_con_calidad_extra, Precio_con_calidad_primera, Precio_por_unidad, Variacion_precio_dia_anterior, Categoria, id]
    );
    return result;
}

async function actualizarProducto_proveedor(id, categoria, nombre, presentacion, precio, proveedor_id) {
    const [result] = await connection.query(
        `UPDATE productos_proveedor 
         SET categoria = ?, nombre = ?, presentacion = ?, precio = ?, proveedor_id = ?
         WHERE id = ?`,
        [categoria, nombre, presentacion, precio, proveedor_id, id]
    );
    return result;
}

// Buscar en la tabla producto
async function buscarProductos(termino) {
    const [rows] = await connection.query(
        `SELECT * FROM producto 
         WHERE id LIKE ? OR Nombre LIKE ? OR Categoria LIKE ?`,
        [`%${termino}%`, `%${termino}%`, `%${termino}%`]
    );
    return rows;
}

// Buscar en la tabla productos_proveedor
async function buscarProductos_proveedor(termino) {
    const [rows] = await connection.query(
        `SELECT * FROM productos_proveedor 
         WHERE nombre LIKE ? OR categoria LIKE ?`,
        [`%${termino}%`, `%${termino}%`]
    );
    return rows;
}



// Buscar productos en la tabla productos_proveedor por proveedor_id
async function buscarProductos_PorProveedor(proveedor_id) {
    const [rows] = await connection.query(
        `SELECT * FROM productos_proveedor WHERE proveedor_id = ?`,
        [proveedor_id]
    );
    return rows;
}

// Exportamos las funciones para que el controlador pueda usarlas.
module.exports = {
    obtenerProductos,
    obtenerProductos_proveedor,
    crearProducto,
    crearProducto_proveedor,
    eliminarProducto_proveedor,
    eliminarProducto,
    actualizarProducto,
    actualizarProducto_proveedor,
    buscarProductos,
    buscarProductos_proveedor,
    buscarProductos_PorProveedor,
    connection
};


