const connection = require('../database/connection'); // conexión MySQL
const pool = connection.connection;
const axios = require('axios');
const  pagosCreadosCounter = require('../metrics');
const mensajesCreadosCounter = require('../metrics')

// URLs de otros microservicios
const CONTRATOS_API_URL = 'http://localhost:3003/contratos';
const USUARIOS_API_URL = 'http://localhost:3001/api/usuarios';
const ENTREGAS_API_URL = 'http://localhost:3005/entregas/mensajes';

// --- Función para verificar si un contrato existe ---
const verificarContrato = async (radicado) => {
  try {
    const response = await axios.get(`${CONTRATOS_API_URL}/${radicado}`);
    return response.status === 200;
  } catch (error) {
    console.error("Error verificando contrato:", error.message);
    return false;
  }
};

// --- Función para verificar si un usuario existe ---
const verificarUsuario = async (idUsuario) => {
  try {
    const response = await axios.get(`${USUARIOS_API_URL}/${idUsuario}`);

    if (Array.isArray(response.data)) {
      return response.data.length > 0;
    }

    if (response.data && Object.keys(response.data).length > 0) {
      return true;
    }

    return false;
  } catch (error) {
    console.error("Error verificando usuario:", error.message);
    return false;
  }
};

// --- Crear un pago (POST) ---
const createPago = async (req, res) => {
  const { fecha, monto, contrato, cliente } = req.body;

  if (!fecha || !monto || !contrato || !cliente) {
    return res.status(400).json({ message: 'Faltan datos requeridos.' });
  }

  const contratoExiste = await verificarContrato(contrato);
  if (!contratoExiste) {
    return res.status(404).json({ message: 'El número de contrato no es válido.' });
  }

  const clienteExiste = await verificarUsuario(cliente);
  if (!clienteExiste) {
    return res.status(404).json({ message: 'El ID de cliente no es válido.' });
  }

  try {
    // Insertar pago en la DB
    const [result] = await pool.query(
      'INSERT INTO pagos (fecha, monto, contrato, cliente) VALUES (?, ?, ?, ?)',
      [fecha, monto, contrato, cliente]
    );
     pagosCreadosCounter.inc()

    // ✅ Respondemos primero al cliente
    res.status(201).json({
      idpago: result.insertId,
      message: 'Pago creado exitosamente.'
    });

   

    // ✅ Enviamos mensaje al microservicio de entregas
    axios.post(ENTREGAS_API_URL, {
      remitente: contrato, // 🔹 ahora el remitente es el número de contrato
      mensaje: `Pago aprobado para el cliente ${cliente}, ya puede generar la entrega`
    }).catch((error) => {
      console.error('Error enviando mensaje a entregas:', error.message);
    });

  } catch (error) {
    console.error('Error creando pago:', error.message);
    res.status(500).json({ message: 'Error al crear el pago.' });
  }
};

// --- Consultar todos los pagos (GET) ---
const getPagos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM pagos');
    res.json(rows);
  } catch (error) {
    console.error('Error consultando pagos:', error.message);
    res.status(500).json({ message: 'Error al consultar los pagos.' });
  }
};

// --- Actualizar un pago (PUT) ---
const updatePago = async (req, res) => {
  const { id } = req.params;
  const { fecha, monto, contrato, cliente } = req.body;

  try {
    const [result] = await pool.query(
      'UPDATE pagos SET fecha = ?, monto = ?, contrato = ?, cliente = ? WHERE idpago = ?',
      [fecha, monto, contrato, cliente, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Pago no encontrado.' });
    }

    res.json({ message: 'Pago actualizado exitosamente.' });
  } catch (error) {
    console.error('Error actualizando pago:', error.message);
    res.status(500).json({ message: 'Error al actualizar el pago.' });
  }
};

// --- Consultar pagos por contrato (GET) ---
const getPagosByRadicado = async (req, res) => {
  const { radicado } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM pagos WHERE contrato = ?', [radicado]);
    res.json(rows);
  } catch (error) {
    console.error('Error consultando pagos por contrato:', error.message);
    res.status(500).json({ message: 'Error al consultar los pagos por contrato.' });
  }
};

// Consultar pagos por número de CLIENTE (GET)
const getPagosByCliente = async (req, res) => {
  const { cliente } = req.params;
  
  try {
    const [rows] = await pool.query('SELECT * FROM pagos WHERE cliente = ?', [cliente]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al consultar los pagos por Cliente.' });
  }
};


module.exports = {
  createPago,
  getPagos,
  updatePago,
  getPagosByRadicado,
  getPagosByCliente,
};
