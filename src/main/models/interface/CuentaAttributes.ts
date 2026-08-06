export interface CuentaAttributes {
  id_cuenta: number;
  nombre: string;
  email: string;
  contraseña: string;
  rol: "socio" | "revendedor" | "admin";
}
