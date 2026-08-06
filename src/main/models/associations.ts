import Cuenta from "./Cuenta";
import Detalle_Venta from "./Detalle_Venta";
import Movimiento_stock from "./Movimiento_stock";
import Producto from "./Producto";
import Reporte_mensual from "./Reporte_mensual";
import Stock_revendedor from "./Stock_revendedor";
import Tipo_venta from "./Tipo_venta";
import Usuario from "./Usuario";
import Venta from "./Venta";

export function initAssociations(): void {
  // 1. Tipo_venta <--> Producto
  // Un tipo de venta (ej: Kilo, Unidad) puede estar en muchos productos.
  Tipo_venta.hasMany(Producto, { foreignKey: "id_tipo_venta" });
  Producto.belongsTo(Tipo_venta, { foreignKey: "id_tipo_venta" });

  // 2. Venta <--> Detalle_Venta
  // Una venta tiene muchos detalles (productos vendidos en esa transacción).
  Venta.hasMany(Detalle_Venta, { foreignKey: "id_venta" });
  Detalle_Venta.belongsTo(Venta, { foreignKey: "id_venta" });

  // 3. Producto <--> Detalle_Venta
  // Un producto puede aparecer en muchos detalles de venta.
  Producto.hasMany(Detalle_Venta, { foreignKey: "id_producto" });
  Detalle_Venta.belongsTo(Producto, { foreignKey: "id_producto" });

  // 4. Producto <--> Movimiento_stock
  // Un producto tiene un historial de muchos movimientos de stock.
  Producto.hasMany(Movimiento_stock, { foreignKey: "id_producto" });
  Movimiento_stock.belongsTo(Producto, { foreignKey: "id_producto" });

  // 5. Usuario <--> Stock_revendedor
  // Un usuario (revendedor) puede tener muchos registros de stock en su poder.
  Usuario.hasMany(Stock_revendedor, { foreignKey: "id_usuario" });
  Stock_revendedor.belongsTo(Usuario, { foreignKey: "id_usuario" });

  // 6. Producto <--> Stock_revendedor
  // Un producto puede estar distribuido en los registros de stock de muchos revendedores.
  Producto.hasMany(Stock_revendedor, { foreignKey: "id_producto" });
  Stock_revendedor.belongsTo(Producto, { foreignKey: "id_producto" });

  // 7. Usuario <--> Venta
  // Un usuario (cliente, socio o revendedor) puede realizar o estar asociado a muchas ventas.
  Usuario.hasMany(Venta, { foreignKey: "id_usuario" });
  Venta.belongsTo(Usuario, { foreignKey: "id_usuario" });
}
