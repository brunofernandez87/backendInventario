import { DataTypes, Model, Optional } from "sequelize";
import { Movimiento_stockAttributes } from "../models/interface/Movimiento_stockAttributes";
import sequelize from "../database/db";
type Movimiento_stockcreationAttributes = Optional<
  Movimiento_stockAttributes,
  "id_movimiento"
>;
class Movimiento_stock
  extends Model<Movimiento_stockAttributes, Movimiento_stockcreationAttributes>
  implements Movimiento_stockAttributes
{
  declare id_movimiento: number;
  declare id_producto: number;
  declare fecha: Date;
  declare tipo_movimiento: "entrada" | "salida" | "ajuste";
  declare cantidad: number;
  declare motivo: string;
}
Movimiento_stock.init(
  {
    id_movimiento: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    id_producto: {
      type: DataTypes.INTEGER,
      references: {
        model: "Producto",
        key: "id_producto",
      },
      allowNull: false,
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    tipo_movimiento: {
      type: DataTypes.ENUM("entrada", "salida", "ajuste"),
      allowNull: false,
    },
    cantidad: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    motivo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Movimiento_Stock",
    timestamps: true,
    underscored: true,
  },
);
export default Movimiento_stock;
