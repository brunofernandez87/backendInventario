export interface Stock_revendedorAttributes {
  id_registro: number;
  id_usuario: number;
  id_producto: number;
  cantidad: number;
  estado: "posee" | "vendido" | "devuelto";
  fecha_entrega: Date;
}
