interface ProductoAttributes {
  id_producto?: number;
  codigo_alfanumerico: string;
  codigo_barras: string;
  nombre: string;
  marca: string;
  ubicacion: string;
  costo_compra: number;
  precio_venta: number;
  id_tipo_venta: number;
  stock_unidades: number;
  stock_paquetes: number;
  unidades_paquete: number;
  bonificacion_paquete: number;
  stock_minimo: number;
  categoria: string;
  alerta_proyeccion: boolean;
}
export default ProductoAttributes;
