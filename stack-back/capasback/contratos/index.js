const express = require("express");
const cors = require("cors"); // 👈 importar cors
const morgan = require('morgan');
const contratosController = require("./controller/contratosController");
const promClient = require('prom-client');
const contratosmodel = require('./model/contratoModel');
const db = contratosmodel.db;

const app = express();

const { httpRequestDurationMicroseconds } = require('./metrics');
const { contratosExistentesGauge } = require('./metrics');


// Middlewares
app.use(morgan('dev'));
app.use(cors()); // 👈 habilitar CORS para todas las rutas
app.use(express.json());

// Montar las rutas de contratos
app.use("/contratos", contratosController);


app.get('/metrics', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT COUNT(*) as count FROM contratos');
    contratosExistentesGauge.set(rows[0].count);

    res.set('Content-Type', promClient.register.contentType);
    res.end(await promClient.register.metrics());
  } catch (error) {
    res.status(500).end(error.message);
  }
});

(async () => {
  try {
    
    app.listen(3002, () => console.log("🚀 Microservicio Contratos en puerto 3002"));
  } catch (err) {
    console.error("❌ Error conectando a la BD:", err);
    process.exit(1);
  }
})();


module.exports.contratosExistentesGauge = contratosExistentesGauge;
module.exports.httpRequestDurationMicroseconds = httpRequestDurationMicroseconds;