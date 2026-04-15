import Joi from "joi";

export const ProductCreateSchema = Joi.object({
	name: Joi.string().required(),
	price: Joi.number().required(),
	image: Joi.string(),
	categoryId: Joi.number().required(),
});
export const ProductUpdateSchema = Joi.object({
	id: Joi.number().required(),
	name: Joi.string(),
	price: Joi.number(),
	image: Joi.string(),
	categoryId: Joi.number(),
});
export const ProductDeleteSchema = Joi.object({
	id: Joi.number().required(),
});
