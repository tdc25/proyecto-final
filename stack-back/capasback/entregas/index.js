const express = require('express');
const entregasRouter = require('./controllers/EntregasController'); // Importa el router
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const PORT = 3005;

const promClient = require('prom-client');
const { entregasExistentesGauge } = require('./metrics');
const { mensajesExistentesGauge } = require('./metrics')
const { connection } = require('./models/EntregasModel');
const { httpRequestDurationMicroseconds } = require('./metrics');

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(entregasRouter); 

app.get('/metrics', async (req, res) => {
  try {
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM entregas');
    entregasExistentesGauge.set(rows[0].count);

    const [rows1] = await connection.query('SELECT COUNT(*) as count FROM mensajes');
    mensajesExistentesGauge.set(rows1[0].count);

    res.set('Content-Type', promClient.register.contentType);
    res.end(await promClient.register.metrics());
  } catch (error) {
    res.status(500).end(error.message);
  }
});

app.listen(PORT, () => {
  console.log(`Microservicio de Entregas ejecutándose en el puerto ${PORT}`);
});



module.exports.entregasExistentesGauge = entregasExistentesGauge;
module.exports.httpRequestDurationMicroseconds = httpRequestDurationMicroseconds;