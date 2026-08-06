import { DataTypes, Model, Optional } from "sequelize";
import { Detalle_ventaAttributes } from "../models/interface/Detalle_VentaAttributes";
import sequelize from "../database/db";
type Detalle_ventacreationAttributes = Optional<
  Detalle_ventaAttributes,
  "id_detalle"
>;
class Detalle_Venta
  extends Model<Detalle_ventaAttributes, Detalle_ventacreationAttributes>
  implements Detalle_ventaAttributes
{
  declare id_detalle: number;
  declare id_venta: number;
  declare id_producto: number;
  declare cantidad: number;
  declare paquete_cerrado: boolean;
  declare precio_unitario: number;
  declare bonificacion: number;
  declare descuento_opcional: number;
  declare total: number;
}
Detalle_Venta.init(
  {
    id_detalle: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    id_venta: {
      type: DataTypes.INTEGER,
      references: {
        model: "Venta",
        key: "id_venta",
      },
      allowNull: false,
    },
    id_producto: {
      type: DataTypes.INTEGER,
      references: {
        model: "Producto",
        key: "id_producto",
      },
      allowNull: false,
    },
    cantidad: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    paquete_cerrado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    precio_unitario: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    descuento_opcional: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    bonificacion: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    total: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Detalle_venta",
    timestamps: true,
    underscored: true,
  },
);
export default Detalle_Venta;
