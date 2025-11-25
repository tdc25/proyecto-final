const promClient = require('prom-client');

const productosCreadosCounter = new promClient.Counter({
  name: 'productos_creados',
  help: 'Número total de usuarios creados en seccion'
});



 const httpRequestDurationMicroseconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duración de las peticiones HTTP en segundos',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.05, 0.1, 0.2, 0.5, 1, 2, 5]
});

module.exports = { 
    productosCreadosCounter,
    httpRequestDurationMicroseconds
 };