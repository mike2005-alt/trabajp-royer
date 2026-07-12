import { Router } from "express";
import { Tela } from "../models/Tela";
import { telas, siguienteId } from "../data/telas.data";
import { verificarToken } from "../middleware/auth.middleware";
import { generarReportePDF } from "../utils/pdf";

const router = Router();

// todas las rutas de este archivo requieren un token válido
router.use(verificarToken);

// Mostrar todas las telas
router.get("/", (req, res) => {
    res.json(telas);
});

// Consultar por nombre -> /telas/buscar/nombre?valor=algodon
// (se define antes que "/:id" para que Express no la confunda con un id)
router.get("/buscar/nombre", (req, res) => {

    const valor = String(req.query.valor || "").toLowerCase();

    const resultado = telas.filter(t =>
        t.nombre_tela.toLowerCase().includes(valor)
    );

    res.json(resultado);
});

// Reporte en PDF de todas las telas o de una búsqueda por nombre
// /telas/reporte  ó  /telas/reporte?nombre=algodon
router.get("/reporte", (req, res) => {

    const nombre = req.query.nombre ? String(req.query.nombre).toLowerCase() : null;

    const datos = nombre
        ? telas.filter(t => t.nombre_tela.toLowerCase().includes(nombre))
        : telas;

    generarReportePDF(res, "Reporte de Telas - Departamento de Empaque", datos);
});

// Reporte en PDF de una tela por id
router.get("/reporte/:id", (req, res) => {

    const id = Number(req.params.id);
    const tela = telas.find(t => t.id_tela === id);

    generarReportePDF(res, `Reporte de Tela - ID ${id}`, tela ? [tela] : []);
});

// Consultar por id
router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    const tela = telas.find(t => t.id_tela === id);

    if (!tela) {
        return res.status(404).json({
            mensaje: "Tela no encontrada"
        });
    }

    res.json(tela);
});

// Registrar una nueva tela
router.post("/", (req, res) => {

    const { nombre_tela, metros_tela, color_tela, calidad_tela, fecha_ingreso } = req.body;

    if (!nombre_tela || !metros_tela || !color_tela || !calidad_tela || !fecha_ingreso) {
        return res.status(400).json({
            mensaje: "Faltan datos: nombre_tela, metros_tela, color_tela, calidad_tela y fecha_ingreso son obligatorios"
        });
    }

    if (!["1era", "2da", "3era"].includes(calidad_tela)) {
        return res.status(400).json({
            mensaje: "calidad_tela debe ser: 1era, 2da o 3era"
        });
    }

    const nueva: Tela = {
        id_tela: siguienteId(),
        nombre_tela,
        metros_tela,
        color_tela,
        calidad_tela,
        fecha_ingreso
    };

    telas.push(nueva);

    res.status(201).json(nueva);
});

// Editar una tela por id
router.put("/:id", (req, res) => {

    const id = Number(req.params.id);

    const tela = telas.find(t => t.id_tela === id);

    if (!tela) {
        return res.status(404).json({
            mensaje: "No existe una tela con ese id"
        });
    }

    const { nombre_tela, metros_tela, color_tela, calidad_tela, fecha_ingreso } = req.body;

    if (calidad_tela && !["1era", "2da", "3era"].includes(calidad_tela)) {
        return res.status(400).json({
            mensaje: "calidad_tela debe ser: 1era, 2da o 3era"
        });
    }

    tela.nombre_tela = nombre_tela ?? tela.nombre_tela;
    tela.metros_tela = metros_tela ?? tela.metros_tela;
    tela.color_tela = color_tela ?? tela.color_tela;
    tela.calidad_tela = calidad_tela ?? tela.calidad_tela;
    tela.fecha_ingreso = fecha_ingreso ?? tela.fecha_ingreso;

    res.json(tela);
});

// Eliminar una tela por id (la confirmación se pide desde el frontend antes de llamar este endpoint)
router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    const existe = telas.find(t => t.id_tela === id);

    if (!existe) {
        return res.status(404).json({
            mensaje: "No existe una tela con ese id"
        });
    }

    const index = telas.findIndex(t => t.id_tela === id);
    telas.splice(index, 1);

    res.json({
        mensaje: "Tela eliminada correctamente"
    });
});

export default router;
