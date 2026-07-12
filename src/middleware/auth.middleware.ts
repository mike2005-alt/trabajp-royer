import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const SECRET_KEY = "clave_secreta_ubam_2026"; // en un proyecto real iría en variables de entorno (.env)

export function verificarToken(req: Request, res: Response, next: NextFunction) {

    const authHeader = req.headers["authorization"];

    // el token normalmente viaja en el header Authorization, pero cuando se
    // abre el PDF directamente en una pestaña nueva (window.open) no se pueden
    // mandar headers personalizados, así que también se acepta por query string: ?token=...
    let token: string | undefined;

    if (authHeader) {
        token = authHeader.split(" ")[1];
    } else if (req.query.token) {
        token = String(req.query.token);
    }

    if (!token) {
        return res.status(401).json({
            mensaje: "Acceso denegado. No se proporcionó un token."
        });
    }

    try {
        const payload = jwt.verify(token, SECRET_KEY);
        (req as any).usuario = payload;
        next();
    } catch (error) {
        return res.status(401).json({
            mensaje: "Token inválido o expirado. Vuelve a iniciar sesión."
        });
    }
}
