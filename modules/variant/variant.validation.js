import Joi from "joi";

export const VariantCreateSchema = Joi.object({
	name: Joi.string().required(),
	price: Joi.number().required(),
	productId: Joi.number().required(),
});
export const VariantUpdateSchema = Joi.object({
	id: Joi.number().required(),
	name: Joi.string(),
	price: Joi.number(),
	productId: Joi.number(),
});
export const variantDeleteSchema = Joi.object({
   id:Joi.number().required()
})