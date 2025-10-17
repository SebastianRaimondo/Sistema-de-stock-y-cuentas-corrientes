import express from "express";
import {
  getClientes,
  crearCliente,
  getClienteById,
  actualizarCliente,
  eliminarCliente
} from "../controllers/clienteController.js";

const router = express.Router();

router.get("/", getClientes);
router.post("/", crearCliente);
router.get("/:id", getClienteById);
router.put("/:id", actualizarCliente);
router.delete("/:id", eliminarCliente);

export default router;
