import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDB } from "../src/main/database/initdb"; // Asegúrate de que la ruta sea correcta

// 1. Cargar las variables de entorno (.env)
dotenv.config();

// 2. Inicializar la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// 3. Configurar Middlewares
// CORS permite que tu frontend en Expo o PWA pueda hacerle peticiones a este backend
app.use(cors());
// express.json permite que tu servidor lea los datos JSON que le mandes al crear productos o ventas
app.use(express.json());

// 4. Ruta de prueba (Health check)
app.get("/", (req: Request, res: Response) => {
  res.send("¡El servidor del depósito está funcionando correctamente!");
});

// 5. Función principal para arrancar todo en orden
const arrancarServidor = async () => {
  try {
    // Primero: Intentar conectar y sincronizar la base de datos
    console.log("Iniciando conexión a la base de datos...");
    await initDB();

    // Segundo: Si la base de datos conectó bien, levantamos el servidor web
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error fatal al arrancar la aplicación: ", error);
  }
};

// 6. Ejecutar el arranque
arrancarServidor();
