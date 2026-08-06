import { DataTypes, Model, Optional } from "sequelize";
import ProductoAttributes from "../models/interface/ProductoAttributes";
import sequelize from "../database/db";
import Tipo_venta from "./Tipo_venta";
type productoCreationAttributes = Optional<ProductoAttributes, "id_producto">;
class Producto
  extends Model<ProductoAttributes, productoCreationAttributes>
  implements ProductoAttributes
{
  declare id_producto?: number;
  declare codigo_alfanumerico: string;
  declare codigo_barras: string;
  declare nombre: string;
  declare marca: string;
  declare ubicacion: string;
  declare costo_compra: number;
  declare precio_venta: number;
  declare id_tipo_venta: number;
  declare stock_unidades: number;
  declare stock_paquetes: number;
  declare unidades_paquete: number;
  declare bonificacion_paquete: number;
  declare stock_minimo: number;
  declare categoria: string;
  declare alerta_proyeccion: boolean;
}
Producto.init(
  {
    id_producto: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    codigo_alfanumerico: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    codigo_barras: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    marca: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    ubicacion: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    costo_compra: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    precio_venta: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    id_tipo_venta: {
      type: DataTypes.INTEGER,
      references: {
        model: "Tipo_venta",
        key: "id_tipo_venta",
      },
      allowNull: false,
    },
    categoria: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    stock_unidades: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    stock_paquetes: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    unidades_paquete: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    bonificacion_paquete: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    stock_minimo: {
      type: DataTypes.DECIMAL,
      allowNull: false,
    },
    alerta_proyeccion: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Producto",
    timestamps: true,
    underscored: true,
  },
);
export default Producto;
