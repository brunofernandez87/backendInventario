import { DataTypes, Model, Optional } from "sequelize";
import { Tipo_ventaAttributes } from "../models/interface/Tipo_ventaAttributes";
import sequelize from "../database/db";
type Tipo_ventaCreationAttributes = Optional<
  Tipo_ventaAttributes,
  "id_tipo_venta"
>;
class Tipo_venta
  extends Model<Tipo_ventaAttributes, Tipo_ventaCreationAttributes>
  implements Tipo_ventaAttributes
{
  declare id_tipo_venta?: number;
  declare nombre: string;
  declare abreviacion: string;
}
Tipo_venta.init(
  {
    id_tipo_venta: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    abreviacion: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Tipo_venta",
    timestamps: true,
    underscored: true,
  },
);
export default Tipo_venta;
