import { Tela } from "../models/Tela";

// "Base de datos" en memoria. Se reinicia cada vez que se reinicia el servidor.
// Aquí es donde, en la versión con MongoDB, se usaría un Model de Mongoose.
export let telas: Tela[] = [
    {
        id_tela: 1,
        nombre_tela: "Algodón",
        metros_tela: 120,
        color_tela: "Blanco",
        calidad_tela: "1era",
        fecha_ingreso: "2025-01-10"
    },
    {
        id_tela: 2,
        nombre_tela: "Poliéster",
        metros_tela: 80,
        color_tela: "Azul",
        calidad_tela: "2da",
        fecha_ingreso: "2025-02-15"
    }
];

export function siguienteId(): number {
    if (telas.length === 0) return 1;
    return Math.max(...telas.map(t => t.id_tela)) + 1;
}
