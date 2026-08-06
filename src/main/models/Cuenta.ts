import { DataTypes, Model, Optional } from "sequelize";
import { CuentaAttributes } from "../models/interface/CuentaAttributes";
import sequelize from "../database/db";
type CuentacreationAttributes = Optional<CuentaAttributes, "id_cuenta">;
class Cuenta
  extends Model<CuentaAttributes, CuentacreationAttributes>
  implements CuentaAttributes
{
  declare id_cuenta: number;
  declare nombre: string;
  declare email: string;
  declare contraseña: string;
  declare rol: "socio" | "revendedor" | "admin";
}
Cuenta.init(
  {
    id_cuenta: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    contraseña: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    rol: {
      type: DataTypes.ENUM("socio", "revendedor", "admin"),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Cuenta",
    timestamps: true,
    underscored: true,
  },
);
export default Cuenta;
