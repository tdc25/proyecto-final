const express = require('express');
const productosController = require('./controllers/productosController');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const promClient = require('prom-client');

const productoModel = require('./models/productosModel');
const connection = productoModel.connection;
const { httpRequestDurationMicroseconds } = require('./metrics');




const productosExistentesGauge = new promClient.Gauge({
  name: 'productos_existentes_proveedor',
  help: 'Número actual de productos en la base de proveedores'
});

const productosExistentes = new promClient.Gauge({
  name: 'productos_existentes_corabastos',
  help: 'Número actual de productos en la base de corabastos'
});

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(productosController);
app.listen(3008, () => {
    console.log('capasBack ejecutandose en el puerto 3008');
});



app.get('/metrics', async (req, res) => {
  try {
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM productos_proveedor');
    productosExistentesGauge.set(rows[0].count);

    const [rows1] = await connection.query('SELECT COUNT(*) as count FROM producto');
    productosExistentes.set(rows1[0].count);

    res.set('Content-Type', promClient.register.contentType);
    res.end(await promClient.register.metrics());
  } catch (error) {
    res.status(500).end(error.message);
  }
});




module.exports.productossExistentesGauge = productosExistentesGauge;
module.exports.httpRequestDurationMicroseconds = httpRequestDurationMicroseconds;