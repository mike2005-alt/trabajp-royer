export type CalidadTela = "1era" | "2da" | "3era";

export interface Tela {
    id_tela: number;
    nombre_tela: string;
    metros_tela: number;
    color_tela: string;
    calidad_tela: CalidadTela;
    fecha_ingreso: string; // formato YYYY-MM-DD
}
