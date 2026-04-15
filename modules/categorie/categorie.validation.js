import Joi from "joi";

export const CategoryCreateSchema = Joi.object({
	name: Joi.string().min(2).max(100).trim().required(),
}).unknown(false);

export const CategoryUpdateSchema = Joi.object({
	id: Joi.number().integer().positive().required(),
	name: Joi.string().min(2).max(100).trim().required(),
}).unknown(false);

export const CategoryDeleteSchema = Joi.object({
	id: Joi.number().integer().positive().required(),
}).unknown(false);
