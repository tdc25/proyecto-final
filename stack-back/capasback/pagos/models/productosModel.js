const mysql = require('mysql2/promise');
const connection = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Herrera786',
  database: process.env.DB_NAME || 'pagos',
  port: Number(process.env.DB_PORT || 3306)
});

async function obtenerProductos() {
    const result = await connection.query('SELECT * FROM producto');
    return result[0];
}
/**
 * Inserta un nuevo producto en la base de datos.
 * @param {object} producto - El objeto con todos los datos del producto a crear.
 * @returns {Promise<object>} El resultado de la operación de inserción.
 */

async function crearProducto(Nombre, Presentacion, Cantidad,Unidad_de_medida,Precio_con_calidad_extra,Precio_con_calidad_primera,Precio_por_unidad,Variacion_precio_dia_anterior, Categoria) {
    const result = await connection.query('INSERT INTO producto VALUES(null,?,?,?,?,?,?,?,?,?)', [Nombre, Presentacion, Cantidad,Unidad_de_medida,Precio_con_calidad_extra,Precio_con_calidad_primera,Precio_por_unidad,Variacion_precio_dia_anterior, Categoria]);
    return result;
}
// Exportamos las funciones para que el controlador pueda usarlas.
module.exports = {
    obtenerProductos,
    crearProducto
};