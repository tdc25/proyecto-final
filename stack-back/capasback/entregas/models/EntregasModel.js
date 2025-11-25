const mysql = require('mysql2/promise');
const connection = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Herrera786',
  database: process.env.DB_NAME || 'entregas',
  port: Number(process.env.DB_PORT || 3306)
});
// ================== PRODUCTOS ==================
async function obtenerProductos() {
  const [rows] = await connection.query('SELECT * FROM producto');
  return rows;
}

async function crearProducto(
  Nombre,
  Presentacion,
  Cantidad,
  Unidad_de_medida,
  Precio_con_calidad_extra,
  Precio_con_calidad_primera,
  Precio_por_unidad,
  Variacion_precio_dia_anterior,
  Categoria
) {
  const [result] = await connection.query(
    'INSERT INTO producto VALUES(null,?,?,?,?,?,?,?,?,?)',
    [
      Nombre,
      Presentacion,
      Cantidad,
      Unidad_de_medida,
      Precio_con_calidad_extra,
      Precio_con_calidad_primera,
      Precio_por_unidad,
      Variacion_precio_dia_anterior,
      Categoria
    ]
  );
  return result.insertId; // 👈 devolvemos solo el ID
}

// ================== ENTREGAS ==================
async function createEntrega({ usuarioId, descripcion, nombreUsuario, emailUsuario, telefonoUsuario }) {
  const [result] = await connection.query(
    `INSERT INTO entregas (usuarioId, descripcion, nombreUsuario, emailUsuario, telefonoUsuario)
     VALUES (?, ?, ?, ?, ?)`,
    [usuarioId, descripcion, nombreUsuario, emailUsuario, telefonoUsuario]
  );
  return result.insertId;
}

async function getAllEntregas() {
  const [rows] = await connection.query(`SELECT * FROM entregas`);
  return rows;
}

// ================== MENSAJES ==================
async function saveMensaje(remitente, mensaje) {
  const [result] = await connection.query(
    `INSERT INTO mensajes (remitente, mensaje) VALUES (?, ?)`,
    [remitente, mensaje]
  );
  return result.insertId; // 👈 devolvemos solo el ID insertado
}

async function getMensajes() {
  const [rows] = await connection.query(`SELECT * FROM mensajes ORDER BY id DESC`);
  return rows;
}

module.exports = {
  // productos
  obtenerProductos,
  crearProducto,
  // entregas
  createEntrega,
  getAllEntregas,
  // mensajes
  saveMensaje,
  getMensajes,
  connection
};
