export interface UsuarioAttributes {
  id_usuario: number;
  nombre: String;
  rol: "socio" | "revendedor" | "admin";
  descuento: number;
}
