export interface VentaAttributes {
  id_venta: number;
  fecha: Date;
  id_usuario: number;
  total: number;
  estado: "pendiente" | "pagado" | "en proceso";
}
