import { Router } from "express";
import * as p from "../controller/producto.controller.js";

const router = Router();

router.post("/", p.crear);
router.get("/", p.listar);
router.get("/:id", p.obtener);
router.put("/:id", p.actualizar);
router.delete("/:id", p.eliminar);

export default router;