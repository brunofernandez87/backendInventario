export interface Movimiento_stockAttributes {
  id_movimiento: number;
  id_producto: number;
  fecha: Date;
  tipo_movimiento: "entrada" | "salida" | "ajuste";
  cantidad: number;
  motivo: string;
}
