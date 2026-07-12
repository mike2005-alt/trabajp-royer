import { Router } from "express";
import jwt from "jsonwebtoken";
import { SECRET_KEY } from "../middleware/auth.middleware";

const router = Router();

// Usuario de prueba fijo, solo para efectos de la práctica.
const USUARIO_VALIDO = {
    usuario: "admin",
    password: "1234"
};

router.post("/login", (req, res) => {

    const { usuario, password } = req.body;

    if (usuario !== USUARIO_VALIDO.usuario || password !== USUARIO_VALIDO.password) {
        return res.status(401).json({
            mensaje: "Usuario o contraseña incorrectos"
        });
    }

    const token = jwt.sign(
        { usuario },
        SECRET_KEY,
        { expiresIn: "10m" } // duración de 10 minutos, como pide la práctica
    );

    res.json({
        mensaje: "Login exitoso",
        token
    });
});

export default router;
