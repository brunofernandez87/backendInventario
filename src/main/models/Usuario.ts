import { DataTypes, Model, Optional } from "sequelize";
import { UsuarioAttributes } from "../models/interface/UsuarioAttributes";
import sequelize from "../database/db";
type UsuariocreationAttributes = Optional<UsuarioAttributes, "id_usuario">;
class Usuario
  extends Model<UsuarioAttributes, UsuariocreationAttributes>
  implements UsuarioAttributes
{
  declare id_usuario: number;
  declare nombre: string;
  declare rol: "socio" | "revendedor" | "admin";
  declare descuento: number;
}
Usuario.init(
  {
    id_usuario: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    rol: {
      type: DataTypes.ENUM("socio", "revendedor", "admin"),
      allowNull: false,
    },
    descuento: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Usuario",
    timestamps: true,
    underscored: true,
  },
);
export default Usuario;
