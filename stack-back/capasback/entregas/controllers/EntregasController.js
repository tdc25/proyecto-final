const { Router } = require('express');
const axios = require("axios");
const EntregasModel = require('../models/EntregasModel');

const entregasCreadasCounter = require('../metrics');
const mensajesCreadosCounter = require('../metrics');

const router = Router();
const USUARIOS_URL = "http://localhost:3001/api/usuarios"; // microservicio de usuarios
const CONTRATOS_URL = "http://localhost:3002/api/contratos"; // microservicio de contratos

// POST - Crear entrega
router.post('/api/entregas', async (req, res) => {
  try {
    const { usuarioId, descripcion } = req.body;

    if (!usuarioId || !descripcion) {
      return res.status(400).json({ success: false, message: "Faltan datos requeridos" });
    }

    // Obtener usuario 
    let usuario;
    try {
      const { data: usuariosArray } = await axios.get(`${USUARIOS_URL}/${usuarioId}`);
      usuario = Array.isArray(usuariosArray) ? usuariosArray[0] : usuariosArray;

      if (!usuario) {
        return res.status(404).json({ success: false, message: "Usuario no encontrado" });
      }
    } catch (error) {
      console.error("Error consultando usuario:", error.message);
      return res.status(500).json({ success: false, message: "Error consultando usuario" });
    }

    // Obtener contratos del usuario desde  
    let contratos = [];
    try {
      const { data } = await axios.get(`${CONTRATOS_URL}/cliente/${usuarioId}`);
      contratos = data.success ? data.data : [];
    } catch (error) {
      console.warn("⚠️ No se pudieron obtener los contratos:", error.message);
    }

    
    const entregaId = await EntregasModel.createEntrega({
      usuarioId,
      descripcion,
      nombreUsuario: usuario.Nombre,
      emailUsuario: usuario.Email,
      telefonoUsuario: usuario.Telefono
    });

    entregasCreadasCounter.inc()

    res.status(201).json({
      success: true,
      data: {
        id: entregaId,
        usuarioId,
        descripcion,
        usuario: {
          nombre: usuario.Nombre,
          email: usuario.Email,
          telefono: usuario.Telefono
        },
        contratos // 👈 agregado
      }
    });

  } catch (error) {
    console.error("Error creando entrega:", error.message);
    res.status(500).json({ success: false, message: "Error creando entrega", error: error.message });
  }
});

// GET - Todas las entregas con datos de usuario y contratos
router.get('/api/entregas', async (req, res) => {
  try {
    const entregas = await EntregasModel.getAllEntregas();

    // Enriquecer cada entrega con datos de usuario y contratos
    const entregasConUsuarioYContratos = await Promise.all(
      entregas.map(async (ent) => {
        let usuario = null;
        let contratos = [];
        try {
          const { data: usuariosArray } = await axios.get(`${USUARIOS_URL}/${ent.usuarioId}`);
          usuario = Array.isArray(usuariosArray) ? usuariosArray[0] : usuariosArray;
        } catch {
          usuario = null;
        }

        try {
          const { data } = await axios.get(`${CONTRATOS_URL}/cliente/${ent.usuarioId}`);
          contratos = data.success ? data.data : [];
        } catch {
          contratos = [];
        }

        return {
          ...ent,
          usuario: usuario ? {
            nombre: usuario.Nombre,
            email: usuario.Email,
            telefono: usuario.Telefono
          } : null,
          contratos
        };
      })
    );

    res.json({ success: true, data: entregasConUsuarioYContratos });

  } catch (error) {
    console.error("Error obteniendo entregas:", error.message);
    res.status(500).json({ success: false, message: "Error obteniendo entregas", error: error.message });
  }
});

// POST - Recibir mensajes desde Pagos o Contratos
router.post('/entregas/mensajes', async (req, res) => {
  const { remitente, mensaje } = req.body;

  if (!remitente || !mensaje) {
    return res.status(400).json({ success: false, message: "Faltan datos requeridos" });
  }

  try {
    const insertId = await EntregasModel.saveMensaje(remitente, mensaje);

    mensajesCreadosCounter.inc()

    res.status(201).json({
      success: true,
      message: "Mensaje recibido",
      data: { id: insertId, remitente, mensaje }
    });
  } catch (error) {
    console.error("Error guardando mensaje:", error.message);
    res.status(500).json({ success: false, message: "Error guardando mensaje", error: error.message });
  }
});

// GET - Listar todos los mensajes
router.get('/api/mensajes', async (req, res) => {
  try {
    const mensajes = await EntregasModel.getMensajes();
    res.json({ success: true, data: mensajes });
  } catch (error) {
    console.error("Error obteniendo mensajes:", error.message);
    res.status(500).json({ success: false, message: "Error obteniendo mensajes", error: error.message });
  }
});

module.exports = router;
