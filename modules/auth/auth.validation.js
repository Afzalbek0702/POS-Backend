import Joi from "joi";

export const RegisterSchema = Joi.object({
	name: Joi.string().min(2).max(50).trim().required(),
	email: Joi.string().email().required(),
	password: Joi.string().min(6).max(32).required(),
	role: Joi.string().valid("USER", "ADMIN").required(),
}).unknown(false);
export const LoginSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string().min(6).max(32).required(),
}).unknown(false);
