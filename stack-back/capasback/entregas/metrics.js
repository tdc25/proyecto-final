const promClient = require('prom-client');

const entregasCreadasCounter = new promClient.Counter({
  name: 'entregas_creadas',
  help: 'Número total de entregas creadas en seccion'
});

const entregasExistentesGauge = new promClient.Gauge({
  name: 'entregas_existentes',
  help: 'Número actual de entregas en la base'
});

const mensajesCreadosCounter = new promClient.Counter({
  name: 'mensajes_creados',
  help: 'Número total de mensajes creados en seccion'
});

const mensajesExistentesGauge = new promClient.Gauge({
  name: 'mensajes_existentes',
  help: 'Número actual de mensajes en la base'
});

const httpRequestDurationMicroseconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duración de las peticiones HTTP en segundos',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.05, 0.1, 0.2, 0.5, 1, 2, 5]
});



module.exports = { 
    entregasCreadasCounter,
    entregasExistentesGauge,
    mensajesCreadosCounter,
    mensajesExistentesGauge,
    httpRequestDurationMicroseconds
 };