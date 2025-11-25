const { Router } = require('express');
const router = Router();
const usuarioModel = require('../models/usuariosModel');
const { usuariosCreadosCounter } = require('../metrics');



// Obtener todos los usuarios
router.get('/api/usuarios', async (req, res) => {
    try {
        const usuarios = await usuarioModel.obtener_usuarios();
        res.status(200).json(usuarios);
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ error: "Error del servidor al obtener los usuarios" });
    }
});

router.post('/api/login', async (req, res) => {
    try {
        const { Usuario, Password } = req.body;

        if (!Usuario || !Password) {
            return res.status(400).json({ error: "Usuario y contraseña son requeridos" });
        }

        // Buscar usuario por Usuario
        const usuario = await usuarioModel.obtener_por_usuario(Usuario);

        if (!usuario) {
            return res.status(401).json({ error: "Usuario no encontrado" });
        }

        // Comparar contraseñas (por ahora sin encriptación)
        if (usuario.Password !== Password) {
            return res.status(401).json({ error: "Contraseña incorrecta" });
        }
        // Verificar si el usuario está deshabilitado
        if (usuario.estado === 'disable') {
            return res.status(403).json({ error: "Usuario deshabilitado. Contacte al administrador." });
        }

        // Si todo bien, devolvemos datos básicos
        res.json({
            mensaje: "Login exitoso",
            usuario: {
                id: usuario.id,
                Usuario: usuario.Usuario,
                Nombre: usuario.Nombre,
                Tipo: usuario.Tipo,
                usuarioId: usuario.Id_usuario,
            }
        });

    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({ error: "Error del servidor en login" });
    }
});


// Crear un nuevo usuario
router.post('/api/usuarios', async (req, res) => {
    try {
        const { Usuario, Nombre, Tipo, Id_usuario, Telefono, Direccion, Email, Password } = req.body;
        if (!Usuario || !Nombre || !Tipo || !Id_usuario || !Email || !Password) {
            return res.status(400).json({ error: "Faltan campos obligatorios" });
        }
        const result = await usuarioModel.crear_usuario(Usuario, Nombre, Tipo, Id_usuario, Telefono, Direccion, Email, Password);
        usuariosCreadosCounter.inc();
        res.status(201).json({ mensaje: "Usuario creado con éxito" });
        
    } catch (error) {
        console.error("Error al insertar usuario:", error);
        res.status(500).json({ error: "Error del servidor al insertar usuario" });
    }
});

// Obtener usuario por id (clave primaria)
router.get('/api/usuarios/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const usuario = await usuarioModel.obtener_por_id(id);
        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        // No enviar password
        const { Password, ...safe } = usuario;
        return res.status(200).json(safe);
    } catch (error) {
        console.error("Error al obtener usuario por id:", error);
        return res.status(500).json({ error: "Error del servidor" });
    }
});

// Obtener usuario por Id_usuario (campo alternativo)
router.get('/api/usuarios/id_usuario/:id_usuario', async (req, res) => {
    try {
        const id_usuario = req.params.id_usuario;
        const usuario = await usuarioModel.obtener_por_id_usuario(id_usuario);
        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        const { Password, ...safe } = usuario;
        return res.status(200).json(safe);
    } catch (error) {
        console.error("Error al obtener usuario por Id_usuario:", error);
        return res.status(500).json({ error: "Error del servidor" });
    }
});

// Actualizar usuario por id
router.put('/api/usuarios/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const allowed = ['Usuario', 'Nombre', 'Tipo', 'Id_usuario', 'Telefono', 'Direccion', 'Email', 'Password'];
        const campos = {};
        allowed.forEach(field => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                campos[field] = req.body[field];
            }
        });
        if (Object.keys(campos).length === 0) {
            return res.status(400).json({ error: "No se enviaron campos válidos para actualizar" });
        }

        const usuarioExistente = await usuarioModel.obtener_por_id(id);
        if (!usuarioExistente) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        const result = await usuarioModel.actualizar_usuario(id, campos);
        if (!result || result.affectedRows === 0) {
            return res.status(500).json({ error: "No se pudo actualizar el usuario" });
        }

        const usuarioActualizado = await usuarioModel.obtener_por_id(id);
        const { Password, ...safe } = usuarioActualizado;
        return res.status(200).json(safe);

    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        return res.status(500).json({ error: "Error del servidor al actualizar usuario" });
    }
});

// Activar usuario
router.put('/api/usuarios/:id/activar', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await usuarioModel.activarUsuario(id);
        res.json({ mensaje: "Usuario activado con éxito", result });
    } catch (error) {
        console.error("Error al activar usuario:", error);
        res.status(500).json({ error: "Error del servidor al activar usuario" });
    }
});

// Desactivar usuario
router.put('/api/usuarios/:id/desactivar', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await usuarioModel.desactivarUsuario(id);
        res.json({ mensaje: "Usuario desactivado con éxito", result });
    } catch (error) {
        console.error("Error al desactivar usuario:", error);
        res.status(500).json({ error: "Error del servidor al desactivar usuario" });
    }
});



// Borrar usuario por id
router.delete('/api/usuarios/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const usuarioExistente = await usuarioModel.obtener_por_id(id);
        if (!usuarioExistente) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        const result = await usuarioModel.borrar_usuario(id);
        if (!result || result.affectedRows === 0) {
            return res.status(500).json({ error: "No se pudo borrar el usuario" });
        }
        return res.status(200).json({ mensaje: "Usuario borrado con éxito" });
    } catch (error) {
        console.error("Error al borrar usuario:", error);
        return res.status(500).json({ error: "Error del servidor al borrar usuario" });
    }
});



module.exports = router;





