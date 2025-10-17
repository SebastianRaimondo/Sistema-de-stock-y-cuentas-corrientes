// index.js
import express from "express";
import dotenv from "dotenv";
import  sequelize  from "./config/database.js";
import productoRoutes from "./routes/productoRoutes.js"; // ← agregado
import ventaRoutes from "./routes/ventaRoutes.js";       // ← agregado
import clienteRoutes from "./routes/clienteRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

// Rutas
app.use("/api/clientes", clienteRoutes);
app.use("/api/productos", productoRoutes); // ← agregado
app.use("/api/ventas", ventaRoutes);       // ← agregado

sequelize
  .sync({ alter: true })
  .then(() => console.log("🗄️ Tablas sincronizadas con la base de datos"))
  .catch((err) => console.error("❌ Error al sincronizar:", err));

app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente 🚀");
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`✅ Servidor escuchando en el puerto ${process.env.PORT || 3000}`);
});
