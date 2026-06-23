import pool from "../../config/db.js";
import bcrypt from "bcrypt";

export async function login(req, res) {
  try {
    const { correo, contrasena } = req.body;

    if (!correo || !contrasena) {
      return res.status(400).json({
        error: "Correo y contraseña son obligatorios",
      });
    }

    const [usuarios] = await pool.execute(
      "SELECT id, nombre, correo, contrasena FROM usuarios WHERE correo = ?",
      [correo],
    );

    if (usuarios.length === 0) {
      return res.status(404).json({
        error: "Usuario no encontrado",
      });
    }

    const usuario = usuarios[0];

    const isMatch = await bcrypt.compare(contrasena, usuario.contrasena);

    if (!isMatch) {
      return res.status(401).json({
        error: "Contraseña incorrecta",
      });
    }

    return res.status(200).json({
      Login: "Exitoso",
      Usuario: {
        Id: usuario.id,
        Nombre: usuario.nombre,
        Correo: usuario.correo,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}
