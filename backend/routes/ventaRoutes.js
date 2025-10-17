import express from "express";
import { crearVenta, listarVentas } from "../controllers/ventaController.js";

const router = express.Router();

router.get("/", listarVentas);
router.post("/", crearVenta);

export default router;
