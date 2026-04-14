import { Router } from "express";
import {
    getCotizaciones,
    getCotizacionesByCliente,
    createCotizacion
} from "./cotizaciones.controller.js";

const router = Router();

router.get("/cotizaciones", getCotizaciones);
router.get("/cotizaciones/cliente/:id_cliente", getCotizacionesByCliente);
router.post("/cotizaciones", createCotizacion);

export default router;