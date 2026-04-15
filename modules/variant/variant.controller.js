import * as variantService from "./variant.service.js";
import {
	VariantCreateSchema,
	variantDeleteSchema,
	VariantUpdateSchema,
} from "./variant.validation.js";

export async function create(req, res, next) {
	try {
		await VariantCreateSchema.validateAsync({
			name: req.body.name,
			price: req.body.price,
			productId: parseInt(req.params.productId),
		});

		await variantService.createVariant({
			name: req.body.name,
			price: req.body.price,
			productId: parseInt(req.params.productId),
		});
		res.status(201).json({ message: "Created" });
	} catch (error) {
		next(error);
	}
}

export async function get(req, res, next) {
	try {
		const variants = await variantService.getVariants();
		res.json(variants);
	} catch (error) {
		next(error);
	}
}

export async function update(req, res, next) {
	try {
		await VariantUpdateSchema.validateAsync({ id: req.params.id, ...req.body });

		await variantService.updateVariant({
			id: req.params.id,
			name: req.body.name,
			price: req.body.price,
		});
		res.status(201).json({ message: "Updated" });
	} catch (error) {
		next(error);
	}
}
export async function remove(req, res, next) {
	try {
		await variantDeleteSchema.validateAsync({ id: Number(req.params.id) });

		await variantService.deleteVariant(req.params.id);
		res.json({ message: "Deleted" });
	} catch (error) {
		next(error);
	}
}
