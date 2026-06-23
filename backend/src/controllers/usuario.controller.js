import pool from "../../config/db.js";
import bcrypt from "bcrypt";

export async function agregarUsuario(req, res) {
  try {
    const { nombre, correo, contrasena, confirmacion } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({
        error: "El nombre es obligatorio",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correo || !emailRegex.test(correo)) {
      return res.status(400).json({
        error: "El correo no tiene un formato válido",
      });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!contrasena || !passwordRegex.test(contrasena)) {
      return res.status(400).json({
        error:
          "La contraseña debe tener mínimo 8 caracteres, mayúsculas, minúsculas y números",
      });
    }

    if (contrasena !== confirmacion) {
      return res.status(400).json({
        error: "La contraseña y la confirmación deben ser iguales",
      });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(contrasena, saltRounds);

    const [result] = await pool.execute(
      `INSERT INTO usuarios (nombre, correo, contrasena)
       VALUES (?, ?, ?)`,
      [nombre, correo, hashedPassword],
    );
    return res.status(201).json({
      id: result.insertId,
      nombre,
      correo,
      mensaje: "Usuario registrado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}

export async function obtenerUsuarios(req, res) {
  try {
    const [usuarios] = await pool.execute(
      "SELECT id, nombre, correo FROM usuarios",
    );

    return res.status(200).json(usuarios);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}

export async function obtenerUsuarioPorId(req, res) {
  try {
    const { id } = req.params;

    const [usuarios] = await pool.execute(
      "SELECT id, nombre, correo FROM usuarios WHERE id = ?",
      [id],
    );

    if (usuarios.length === 0) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    return res.status(200).json(usuarios[0]);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}

export async function actualizarUsuario(req, res) {
  try {
    const { id } = req.params;
    const { nombre, correo } = req.body;

    const [result] = await pool.execute(
      `UPDATE usuarios
       SET nombre = ?, correo = ?
       WHERE id = ?`,
      [nombre, correo, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    return res.status(200).json({
      id,
      nombre,
      correo,
      mensaje: "Usuario actualizado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}

export async function eliminarUsuario(req, res) {
  try {
    const { id } = req.params;

    const [result] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    return res.status(200).json({
      mensaje: "Usuario eliminado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}
