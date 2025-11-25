const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Herrera786',
  database: process.env.DB_NAME || 'pagos',
  port: Number(process.env.DB_PORT || 3306)
});

module.exports.connection = connection;