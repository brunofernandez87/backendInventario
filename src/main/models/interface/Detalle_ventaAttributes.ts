export interface Detalle_ventaAttributes {
  id_detalle: number;
  id_venta: number;
  id_producto: number;
  cantidad: number;
  paquete_cerrado: boolean;
  precio_unitario: number;
  bonificacion: number;
  descuento_opcional: number;
  total: number;
}
