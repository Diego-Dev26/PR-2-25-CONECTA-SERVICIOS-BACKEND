import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

// Conexión a MongoDB Atlas
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI); // Mongoose 7+ no requiere opciones extra
    console.log("✅ Conectado a MongoDB Atlas");
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err.message);
    process.exit(1);
  }
}
connectDB();

// Healthcheck simple
app.get("/health", (_req, res) => {
  const state = ["desconectado","conectando","conectado","desconectando"][mongoose.connection.readyState] || "desconocido";
  res.json({ db: state });
});

// Ruta de prueba
app.get("/", (_req, res) => {
  res.send("🚀 API Conecta Servicios (Mongo) funcionando");
});

// Cierre limpio
process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("🔌 Conexión a MongoDB cerrada");
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
