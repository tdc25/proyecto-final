const { Router } = require('express');
const router = Router();
const productosModel = require('../models/productosModel');
const { productosCreadosCounter } = require('../metrics');


router.get('/api/productos', async (req, res) => {
    try {
        const productos = await productosModel.obtenerProductos();
        res.status(200).json(productos);
    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({
            error: "Error del servidor al obtener los productos"
        });
    }
});


router.get('/api/productos_proveedor', async (req, res) => {
    try {
        const productos = await productosModel.obtenerProductos_proveedor();
        res.status(200).json(productos);   
    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({
            error: "Error del servidor al obtener los productos"
        });
    }
});


router.post('/api/productos', async (req, res) => {
    try {
        const { Nombre, Presentacion, Cantidad,Unidad_de_medida,Precio_con_calidad_extra,Precio_con_calidad_primera,Precio_por_unidad,Variacion_precio_dia_anterior,Categoria } = req.body;
        const result = await productosModel.crearProducto(Nombre, Presentacion, Cantidad,Unidad_de_medida,Precio_con_calidad_extra,Precio_con_calidad_primera,Precio_por_unidad,Variacion_precio_dia_anterior,Categoria);
        res.status(201).json({ mensaje: "Producto creado con éxito" });
        
    } catch (error) {
        console.error("Error al insertar producto:", error);
        res.status(500).json({
            error: "Error del servidor al insertar producto"
        });
    }
});


// crear producto proveedor

router.post('/api/productos_proveedor', async (req, res) => {
    try {
        const { categoria, nombre, presentacion, precio, proveedor_id } = req.body;

        await productosModel.crearProducto_proveedor(categoria, nombre, presentacion, precio, proveedor_id);
        res.status(201).json({ mensaje: "Producto de proveedor creado con éxito" });
        productosCreadosCounter.inc()
    } catch (error) {
        console.error("Error al insertar producto_proveedor:", error.message);
        res.status(400).json({ error: error.message });
    }
});


router.delete('/api/productos_proveedor/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await productosModel.eliminarProducto_proveedor(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.status(200).json({ mensaje: "Producto eliminado con éxito" });
    } catch (error) {
        console.error("Error al eliminar producto_proveedor:", error);
        res.status(500).json({ error: "Error del servidor al eliminar producto_proveedor" });
    }
});

router.delete('/api/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await productosModel.eliminarProducto(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.status(200).json({ mensaje: "Producto eliminado con éxito" });
    } catch (error) {
        console.error("Error al eliminar producto:", error);
        res.status(500).json({ error: "Error del servidor al eliminar producto" });
    }
});

router.put('/api/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { Nombre, Presentacion, Cantidad, Unidad_de_medida, Precio_con_calidad_extra, Precio_con_calidad_primera, Precio_por_unidad, Variacion_precio_dia_anterior, Categoria } = req.body;

        const result = await productosModel.actualizarProducto(id, Nombre, Presentacion, Cantidad, Unidad_de_medida, Precio_con_calidad_extra, Precio_con_calidad_primera, Precio_por_unidad, Variacion_precio_dia_anterior, Categoria);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.status(200).json({ mensaje: "Producto actualizado con éxito" });
    } catch (error) {
        console.error("Error al actualizar producto:", error);
        res.status(500).json({ error: "Error del servidor al actualizar producto" });
    }
});

router.put('/api/productos_proveedor/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { categoria, nombre, presentacion, precio, proveedor_id } = req.body;

        const result = await productosModel.actualizarProducto_proveedor(id, categoria, nombre, presentacion, precio, proveedor_id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Producto de proveedor no encontrado" });
        }

        res.status(200).json({ mensaje: "Producto de proveedor actualizado con éxito" });
    } catch (error) {
        console.error("Error al actualizar producto_proveedor:", error);
        res.status(500).json({ error: "Error del servidor al actualizar producto_proveedor" });
    }
});

router.get('/api/productos/buscar/:termino', async (req, res) => {
    try {
        const { termino } = req.params;
        const productos = await productosModel.buscarProductos(termino);

        if (productos.length === 0) {
            return res.status(404).json({ mensaje: "No se encontraron productos" });
        }

        res.status(200).json(productos);
    } catch (error) {
        console.error("Error al buscar productos:", error);
        res.status(500).json({ error: "Error del servidor al buscar productos" });
    }
});


router.get('/api/productos_proveedor/buscar/:termino', async (req, res) => {
    try {
        const { termino } = req.params;
        const productos = await productosModel.buscarProductos_proveedor(termino);

        if (productos.length === 0) {
            return res.status(404).json({ mensaje: "No se encontraron productos de proveedor" });
        }

        res.status(200).json(productos);
    } catch (error) {
        console.error("Error al buscar productos_proveedor:", error);
        res.status(500).json({ error: "Error del servidor al buscar productos_proveedor" });
    }
});

// Buscar en productos_proveedor por proveedor_id
router.get('/api/productos_proveedor/proveedor/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const productos = await productosModel.buscarProductos_PorProveedor(id);

        if (productos.length === 0) {
            return res.status(404).json({ mensaje: "No se encontraron productos de proveedor con este id" });
        }

        res.status(200).json(productos);
    } catch (error) {
        console.error("Error al buscar productos_proveedor por proveedor:", error);
        res.status(500).json({ error: "Error del servidor al buscar productos_proveedor" });
    }
});






module.exports = router;