import { DataTypes, Model, Optional } from "sequelize";
import { VentaAttributes } from "../models/interface/VentaAttributes";
import sequelize from "../database/db";
type VentacreationAttributes = Optional<VentaAttributes, "id_venta">;
class Venta
  extends Model<VentaAttributes, VentacreationAttributes>
  implements VentaAttributes
{
  declare id_venta: number;
  declare fecha: Date;
  declare id_usuario: number;
  declare total: number;
  declare estado: "pendiente" | "pagado" | "en proceso";
}
Venta.init(
  {
    id_venta: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    total: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    estado: {
      type: DataTypes.ENUM("pendiente", "pagado", "en proceso"),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Venta",
    timestamps: true,
    underscored: true,
  },
);
export default Venta;
