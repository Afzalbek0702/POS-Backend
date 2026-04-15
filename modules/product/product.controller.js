import * as productService from "./product.service.js";
import {
	ProductCreateSchema,
	ProductDeleteSchema,
	ProductUpdateSchema,
} from "./product.validation.js";

export const createProduct = async (req, res, next) => {
	try {
		await ProductCreateSchema.validateAsync(req.body);

		const product = await productService.createProduct(req.body);
		res.status(201).json(product);
	} catch (err) {
		next(err);
	}
};

export const getProducts = async (req, res, next) => {
	try {
		const products = await productService.getProducts();
		res.status(200).json(products);
	} catch (err) {
		next(err);
	}
};

export const updateProduct = async (req, res, next) => {
	try {
		await ProductUpdateSchema.validateAsync({
			...req.body,
			id: Number(req.params.id),
		});

		const product = await productService.updateProduct(req.params.id, req.body);
		res.status(201).json(product);
	} catch (err) {
		next(err);
	}
};

export const deleteProduct = async (req, res, next) => {
	try {
		await ProductDeleteSchema.validateAsync({ id: Number(req.params.id) });

		await productService.deleteProduct(req.params.id);
		res.status(200).json({ message: "Deleted" });
	} catch (err) {
		next(err);
	}
};
