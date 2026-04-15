import * as categorieService from "./categorie.service.js";
import {
	CategoryCreateSchema,
	CategoryUpdateSchema,
	CategoryDeleteSchema,
} from "./categorie.validation.js";

export const createCategorie = async (req, res, next) => {
	try {
		await CategoryCreateSchema.validateAsync(req.body);

		const categorie = await categorieService.createCategorie(req.body);
		res.status(201).json(categorie);
	} catch (err) {
		next(err);
	}
};

export const getCategories = async (req, res, next) => {
	try {
		const categorie = await categorieService.getCategories();
		res.json(categorie);
	} catch (err) {
		next(err);
	}
};

export const updateCategory = async (req, res, next) => {
	const { name } = req.body;

	try {
		await CategoryUpdateSchema.validateAsync({
			id: Number(req.params.id),
			name,
		});

		const categorie = await categorieService.updateCategory(
			req.params.id,
			name,
		);

		res.json(categorie);
	} catch (err) {
		next(err);
	}
};
export const deleteCategory = async (req, res, next) => {
	try {
		await CategoryDeleteSchema.validateAsync({ id: req.params.id });

		await categorieService.deleteCategory(req.params.id);
		res.json("Deleted");
	} catch (err) {
		next(err);
	}
};
