const promClient = require('prom-client');

const contratosCreadosCounter = new promClient.Counter({
  name: 'contratos_creados',
  help: 'Número total de contratos creados en seccion'
});

const contratosExistentesGauge = new promClient.Gauge({
  name: 'contratos_existentes',
  help: 'Número actual de contratos en la base'
});

const httpRequestDurationMicroseconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duración de las peticiones HTTP en segundos',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.05, 0.1, 0.2, 0.5, 1, 2, 5]
});

module.exports = { 
    contratosCreadosCounter,
    contratosExistentesGauge,
    httpRequestDurationMicroseconds
 };