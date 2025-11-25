const express = require('express');
const usuariosController = require('./controllers/usuariosController');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const promClient = require('prom-client');

const usuariosModel = require('./models/usuariosModel');
const connection = usuariosModel.connection;


const { usuariosCreadosCounter } = require('./metrics');
const { httpRequestDurationMicroseconds } = require('./metrics');

const usuariosExistentesGauge = new promClient.Gauge({
  name: 'usuarios_existentes',
  help: 'Número actual de usuarios en la base'
});




app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(usuariosController);

app.use((req, res, next) => {
  const end = httpRequestDurationMicroseconds.startTimer({
    method: req.method,
    route: req.route ? req.route.path : req.path,
  });

  res.on('finish', () => {
    end({ code: res.statusCode });
  });

  next();
});

// Inicializa métricas...
app.get('/metrics', async (req, res) => {
  try {
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM usuarios');
    usuariosExistentesGauge.set(rows[0].count);

    res.set('Content-Type', promClient.register.contentType);
    res.end(await promClient.register.metrics());
  } catch (error) {
    res.status(500).end(error.message);
  }
});





app.listen(3001, () => {
    console.log('Usuarios ejecutandose en el puerto 3001');
});

module.exports.usuariosCreadosCounter = usuariosCreadosCounter;
module.exports.usuariosExistentesGauge = usuariosExistentesGauge;
module.exports.httpRequestDurationMicroseconds = httpRequestDurationMicroseconds;
