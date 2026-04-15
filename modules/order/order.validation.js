import Joi from "joi";

export const createOrderSchema = Joi.object({
	items: Joi.array()
		.items(
			Joi.object({
				productId: Joi.number().required(),
				variantId: Joi.number().optional(),
				quantity: Joi.number().integer().min(1).required(),
			}).unknown(false),
		)
		.min(1)
		.required(),
}).unknown(false);
