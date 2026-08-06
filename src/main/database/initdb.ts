import mysql from "mysql2/promise";
import sequelize from "../database/db";
import { initAssociations } from "../models/associations"; // Asegúrate de que la ruta sea la correcta

// Importar todos los modelos de tu sistema de inventario
import "../models/Cuenta";
import "../models/Detalle_Venta";
import "../models/Movimiento_stock";
import "../models/Producto";
import "../models/Reporte_mensual";
import "../models/Stock_revendedor";
import "../models/Tipo_venta";
import "../models/Usuario";
import "../models/Venta";

export const initDB = async (): Promise<void> => {
  try {
    console.log("Verificando si la base de datos existe...");

    // 1. Nos conectamos al servidor de MySQL SIN especificar la base de datos
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
    });

    // 2. Creamos la base de datos si no existe
    const dbName = process.env.DB_NAME || "inventario_db";
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);

    // Cerramos esta conexión temporal
    await connection.end();
    console.log(`Base de datos '${dbName}' lista.`);

    // 3. Armamos las relaciones de Sequelize
    initAssociations();

    // 4. Sincronizamos con la base de datos (aquí se crean todas las tablas)
    await sequelize.sync({ force: false });
    console.log("Todas las tablas fueron sincronizadas correctamente.");
  } catch (error) {
    console.error("Error fatal al inicializar la base de datos: ", error);
  }
};
