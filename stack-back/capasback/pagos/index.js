// index.js

const express = require('express');
const app = express();
const { pagosRoutes } = require('./routes/pagosroutes.js');
const morgan = require('morgan');
const cors = require('cors');

const promClient = require('prom-client');
const { pagosExistentesGauge } = require('./metrics');
const { connection } = require('./database/connection'); // conexión MySQL
const { httpRequestDurationMicroseconds } = require('./metrics');



// --- Servidor Principal de Pagos (Puerto 3004) ---
app.use(cors());
app.use(morgan('dev'))
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(pagosRoutes);

app.get('/metrics', async (req, res) => {
  try {
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM pagos');
    pagosExistentesGauge.set(rows[0].count);

    res.set('Content-Type', promClient.register.contentType);
    res.end(await promClient.register.metrics());
  } catch (error) {
    res.status(500).end(error.message);
  }
});


const PORT = 3004;
app.listen(PORT, () => {
  console.log(`Microservicio de pagos corriendo en el puerto ${PORT} `);
});


module.exports.pagosExistentesGauge = pagosExistentesGauge;
module.exports.httpRequestDurationMicroseconds = httpRequestDurationMicroseconds;