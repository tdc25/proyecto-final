const mysql = require('mysql2/promise');
const connection = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Herrera786',
  database: process.env.DB_NAME || 'usuarios',
  port: Number(process.env.DB_PORT || 3306)
});


// Obtener todos los usuarios
async function obtener_usuarios() {
    const [rows] = await connection.query('SELECT * FROM usuarios');
    return rows;
}

// Crear un nuevo usuario
async function crear_usuario(Usuario, Nombre, Tipo, Id_usuario, Telefono, Direccion, Email, Password) {
    const sql = `INSERT INTO usuarios 
        (Usuario, Nombre, Tipo, Id_usuario, Telefono, Direccion, Email, Password) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const [result] = await connection.query(sql, [Usuario, Nombre, Tipo, Id_usuario, Telefono, Direccion, Email, Password]);
    return result;
}

// Obtener usuario por id (clave primaria)
async function obtener_por_id(id) {
    const sql = 'SELECT * FROM usuarios WHERE id = ? LIMIT 1';
    const [rows] = await connection.query(sql, [id]);
    return rows[0];
}

// Obtener usuario por Id_usuario (campo único)
async function obtener_por_id_usuario(id_usuario) {
    const [rows] = await connection.query( 
        'SELECT * FROM usuarios WHERE Id_usuario = ? LIMIT 1',
        [id_usuario, id_usuario]);
    return rows[0];

}

// Obtener usuario por usuario (campo único)
async function obtener_por_usuario(usuario) {
    const sql = 'SELECT * FROM usuarios WHERE usuario = ? LIMIT 1';
    const [rows] = await connection.query(sql, [usuario]);
    return rows[0];
}

// Actualizar usuario por id con campos dinámicos
// campos es un objeto { campo: valor, ... }
async function actualizar_usuario(id, campos) {
    const keys = Object.keys(campos);
    if (keys.length === 0) {
        return null; // nada que actualizar
    }
    const setClauses = keys.map(k => `${k} = ?`).join(', ');
    const values = keys.map(k => campos[k]);
    values.push(id); // Para WHERE
    const sql = `UPDATE usuarios SET ${setClauses} WHERE id = ?`;
    const [result] = await connection.query(sql, values);
    return result;
}

// Borrar usuario por id
async function borrar_usuario(id) {
    const sql = 'DELETE FROM usuarios WHERE id = ?';
    const [result] = await connection.query(sql, [id]);
    return result;
}

async function activarUsuario(id) {
    const sql = 'UPDATE usuarios SET estado = "enable" WHERE id = ?';
    const [result] = await connection.query(sql, [id]);
    return result;
}

async function desactivarUsuario(id) {
    const sql = 'UPDATE usuarios SET estado = "disable" WHERE id = ?';
    const [result] = await connection.query(sql, [id]);
    return result;
}

module.exports = {
    obtener_usuarios,
    crear_usuario,
    obtener_por_id,
    obtener_por_usuario,
    actualizar_usuario,
    borrar_usuario,
    activarUsuario,
    desactivarUsuario,
    obtener_por_id_usuario,
    connection
};
