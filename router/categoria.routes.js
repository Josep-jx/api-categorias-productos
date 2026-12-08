import { Router } from "express";
import * as c from "../controller/categoria.controller.js";

const router = Router();

router.post("/", c.crear);
router.get("/", c.listar);
router.get("/:id", c.obtener);
router.put("/:id", c.actualizar);
router.delete("/:id", c.eliminar);

export default router;