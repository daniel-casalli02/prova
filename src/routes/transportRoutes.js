import { Router } from "express";
import * as transportController from './../controllers/transportController.js'
const router = Router();

router.get("/", transportController.listarTodos);
router.get("/id/:id", transportController.listarUm);
router.get("/linha/:linha", transportController.linha);
router.get("/horario/:horario", transportController.horario);
router.get("/origem/:origem", transportController.origem);
router.get("/destino/:destino", transportController.destino);
router.get("/status/:status", transportController.status);
router.post("/", transportController.criar);
router.delete("/:id", transportController.deletar);
router.put("/:id", transportController.atualizar);

export default router;