import { Router } from "express";
import * as categorieController from "./categorie.controller.js";
const router = Router();
router.get('/',categorieController.getCategories)
router.post('/',categorieController.createCategorie)
router.put('/:id',categorieController.updateCategory)
router.delete('/:id', categorieController.deleteCategory)
export default router