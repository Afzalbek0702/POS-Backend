import { Router } from "express";
import * as variantController from "./variant.controller.js";
const router = Router();
router.get("/:productId/variants", variantController.get);
router.post("/:productId/variants", variantController.create);
router.patch("/variants/:id", variantController.update);
router.delete("/variants/:id", variantController.remove);
export default router;
