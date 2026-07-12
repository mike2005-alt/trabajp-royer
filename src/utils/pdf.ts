import PDFDocument from "pdfkit";
import { Response } from "express";
import fs from "fs";
import path from "path";
import { Tela } from "../models/Tela";

// Carpeta donde se guarda una copia de cada reporte generado
const CARPETA_REPORTES = path.join(__dirname, "..", "..", "reportes");

export function generarReportePDF(res: Response, titulo: string, telas: Tela[]) {

    const doc = new PDFDocument({ margin: 40, size: "A4" });

    // asegurarse de que la carpeta "reportes" exista
    if (!fs.existsSync(CARPETA_REPORTES)) {
        fs.mkdirSync(CARPETA_REPORTES, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const nombreArchivo = `reporte_${timestamp}.pdf`;
    const rutaArchivo = path.join(CARPETA_REPORTES, nombreArchivo);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename=${nombreArchivo}`);

    // el PDF se envía al cliente (res) Y se guarda una copia en disco (reportes/) al mismo tiempo
    doc.pipe(res);
    doc.pipe(fs.createWriteStream(rutaArchivo));

    doc.fontSize(18).text(titulo, { align: "center" });
    doc.moveDown();
    doc.fontSize(10).text(`Fecha de generación: ${new Date().toLocaleString()}`, { align: "right" });
    doc.moveDown(1.5);

    // encabezados de la tabla
    const columnas = ["ID", "Nombre", "Metros", "Color", "Calidad", "Fecha ingreso"];
    const anchoColumnas = [40, 110, 60, 80, 60, 100];
    let x = doc.x;
    let y = doc.y;

    doc.font("Helvetica-Bold").fontSize(10);
    columnas.forEach((col, i) => {
        doc.text(col, x, y, { width: anchoColumnas[i] });
        x += anchoColumnas[i];
    });

    y += 18;
    doc.moveTo(40, y).lineTo(490, y).stroke();
    y += 6;

    doc.font("Helvetica").fontSize(10);

    if (telas.length === 0) {
        doc.text("No se encontraron registros para esta consulta.", 40, y);
    }

    telas.forEach(t => {
        x = 40;
        const fila = [
            String(t.id_tela),
            t.nombre_tela,
            String(t.metros_tela),
            t.color_tela,
            t.calidad_tela,
            t.fecha_ingreso
        ];

        fila.forEach((valor, i) => {
            doc.text(valor, x, y, { width: anchoColumnas[i] });
            x += anchoColumnas[i];
        });

        y += 20;

        // salto de página si ya no cabe otra fila
        if (y > 760) {
            doc.addPage();
            y = 40;
        }
    });

    doc.end();
}
