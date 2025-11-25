const promClient = require('prom-client');

const pagosCreadosCounter = new promClient.Counter({
  name: 'pagos_creados',
  help: 'Número total de pagos creados en seccion'
});

const pagosExistentesGauge = new promClient.Gauge({
  name: 'pagos_existentes',
  help: 'Número actual de pagos en la base'
});


const httpRequestDurationMicroseconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duración de las peticiones HTTP en segundos',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.05, 0.1, 0.2, 0.5, 1, 2, 5]
});




module.exports = { 
    pagosCreadosCounter,
    pagosExistentesGauge,
    httpRequestDurationMicroseconds
 };