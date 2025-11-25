const { Router } = require('express');
const router = Router();
const {
  createPago,
  getPagos,
  updatePago,
  getPagosByRadicado,
  getPagosByCliente,
} = require('../controllers/pagosController');

// Rutas para la API REST de pagos
router.post('/pagos', createPago);
router.get('/pagos', getPagos);
router.put('/pagos/:id', updatePago);
router.get('/pagos/radicado/:radicado', getPagosByRadicado);
router.get('/pagos/cliente/:cliente', getPagosByCliente);

module.exports.pagosRoutes = router;