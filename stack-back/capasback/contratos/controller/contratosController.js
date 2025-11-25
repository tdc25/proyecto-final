const express = require("express");
const axios = require("axios");
const db = require("../model/contratoModel");
const { contratosCreadosCounter } = require("../metrics");

const router = express.Router();

// URLs de microservicios
const USERS_MS = "http://localhost:3001/api/usuarios";
const PRODUCTOS_MS = "http://localhost:3000/api/productos_proveedor";

// Función para generar radicado único
const generarRadicadoUnico = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `CONTR-${timestamp}-${random}`;
};

// Crear contrato
router.post("/", async (req, res) => {
  try {
    const { clienteId, productos, tipoContrato, metodoPago } = req.body;

    if (!productos || !Array.isArray(productos) || productos.length === 0) {
      return res.status(400).json({ error: "El array 'productos' está vacío o es inválido" });
    }

    // 1. Validar cliente
    const clienteRes = await axios.get(`${USERS_MS}/${clienteId}`);
    if (!clienteRes.data) {
      return res.status(400).json({ error: "Cliente inválido" });
    }

    // 2. Obtener todos los productos_proveedor
    const productosRes = await axios.get(PRODUCTOS_MS);
    const todosLosProductos = productosRes.data;

    // 3. Calcular monto total y proveedor
    let montoTotal = 0;
    let proveedor_id = null;
    const productosConPrecio = [];

    for (const item of productos) {
      const productoId = item.productoProveedorId || item.productoId;
      if (!productoId) {
        return res.status(400).json({ error: "El producto no tiene ID válido" });
      }

      if (!item.cantidad || item.cantidad <= 0) {
        return res.status(400).json({ error: `Cantidad inválida para el producto ${productoId}` });
      }

      const producto = todosLosProductos.find(p => p.id == productoId);
      if (!producto) {
        return res.status(400).json({ error: `Producto proveedor ${productoId} inválido o no encontrado` });
      }

      if (!proveedor_id) {
        proveedor_id = producto.proveedor_id;
      } else if (proveedor_id !== producto.proveedor_id) {
        return res.status(400).json({ error: "Todos los productos deben ser del mismo proveedor" });
      }

      const subtotal = item.cantidad * producto.precio;
      montoTotal += subtotal;

      productosConPrecio.push({
        productoId,
        cantidad: item.cantidad,
        precioUnitario: producto.precio,
        subtotal,
        nombreProducto: producto.nombre || "Producto sin nombre"
      });
    }

    // 4. Generar radicado único
    const radicado = generarRadicadoUnico();

    // 5. Guardar contrato
    const [result] = await db.query(
      "INSERT INTO contratos (radicado, clienteId, proveedor_id, tipoContrato, metodoPago, montoTotal, estado, fechaCreacion) VALUES (?, ?, ?, ?, ?, ?, 'ACTIVO', NOW())",
      [radicado, clienteId, proveedor_id, tipoContrato, metodoPago, montoTotal]
    );

    const contratoId = result.insertId;

    // 6. Guardar productos del contrato
    for (const item of productosConPrecio) {
      await db.query(
        "INSERT INTO contrato_productos (contratoId, productoId, nombreProducto, cantidad, precioUnitario, subtotal) VALUES (?, ?, ?, ?, ?, ?)",
        [contratoId, item.productoId, item.nombreProducto, item.cantidad, item.precioUnitario, item.subtotal]
      );
    }
    contratosCreadosCounter.inc()

    res.status(201).json({
      message: "✅ Contrato creado con éxito",
      contratoId,
      radicado,
      montoTotal,
      proveedor_id,
      productos: productosConPrecio
    });

  } catch (err) {
    console.error("❌ Error creando contrato:", err.message);

    if (err.response) {
      return res.status(err.response.status).json({ error: err.response.data.error || err.message });
    }
    res.status(500).json({ error: "Error interno creando contrato", details: err.message });
  }
});

// Obtener todos los contratos
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM contratos");
    res.json(rows);
  } catch (error) {
    console.error("❌ Error obteniendo contratos:", error.message);
    res.status(500).json({ error: "Error obteniendo contratos" });
  }
});

// Obtener contrato por ID
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM contratos WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Contrato no encontrado" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("❌ Error obteniendo contrato:", error.message);
    res.status(500).json({ error: "Error obteniendo contrato" });
  }
});

// Cancelar contrato (lógico: estado = CANCELADO)
router.put("/:id/cancelar", async (req, res) => {
  try {
    const contratoId = req.params.id;

    const [result] = await db.query(
      "UPDATE contratos SET estado = 'CANCELADO' WHERE id = ?",
      [contratoId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Contrato no encontrado" });
    }

    res.json({ mensaje: "✅ Contrato cancelado con éxito" });
  } catch (error) {
    console.error("❌ Error cancelando contrato:", error.message);
    res.status(500).json({ error: "Error cancelando contrato" });
  }
});

module.exports = router;
