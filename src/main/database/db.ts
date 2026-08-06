import { Sequelize } from "sequelize";
import dotenv from "dotenv";

// Inicializar variables de entorno
dotenv.config();

// Conexión a MySQL (Sirve para local y para TiDB en la nube)
const sequelize = new Sequelize(
  process.env.DB_NAME || "inventario",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    port: Number(process.env.DB_PORT) || 3306,
    logging: false, // Para que no llene la consola de consultas SQL
  },
);

export default sequelize;
