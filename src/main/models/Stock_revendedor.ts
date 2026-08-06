import { DataTypes, Model, Optional } from "sequelize";
import { Stock_revendedorAttributes } from "../models/interface/Stock_revendedorAttributes";
import sequelize from "../database/db";
type Stock_revendedorcreationAttributes = Optional<
  Stock_revendedorAttributes,
  "id_registro"
>;
class Stock_revendedor
  extends Model<Stock_revendedorAttributes, Stock_revendedorcreationAttributes>
  implements Stock_revendedorAttributes
{
  declare id_registro: number;
  declare id_usuario: number;
  declare id_producto: number;
  declare cantidad: number;
  declare estado: "posee" | "vendido" | "devuelto";
  declare fecha_entrega: Date;
}
Stock_revendedor.init(
  {
    id_registro: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      references: {
        model: "Usuario",
        key: "id_usuario",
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
    estado: {
      type: DataTypes.ENUM("posee", "vendido", "devuelto"),
      allowNull: false,
    },
    fecha_entrega: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Stock_revendedor",
    timestamps: true,
    underscored: true,
  },
);
export default Stock_revendedor;
