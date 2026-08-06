import { DataTypes, Model, Optional } from "sequelize";
import { Reporte_mensualAttributes } from "../models/interface/Reporte_mensualAttributes";
import sequelize from "../database/db";
type Reporte_mensualcreationAttributes = Optional<
  Reporte_mensualAttributes,
  "id_movimiento"
>;
class Reporte_mensual
  extends Model<Reporte_mensualAttributes, Reporte_mensualcreationAttributes>
  implements Reporte_mensualAttributes
{
  declare id_reporte: number;
  declare fecha: Date;
  declare cantidad_ventas: number;
  declare productos_vendidos: number;
  declare costos_totales: number;
  declare ganancia_neta: number;
}
Reporte_mensual.init(
  {
    id_reporte: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    cantidad_ventas: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productos_vendidos: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    costos_totales: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    ganancia_neta: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Reporte_mensual",
    timestamps: true,
    underscored: true,
  },
);
export default Reporte_mensual;
