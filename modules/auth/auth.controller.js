import * as authService from "./auth.service.js";
import { LoginSchema, RegisterSchema } from "./auth.validation.js";

export const register = async (req, res, next) => {
	try {
		await RegisterSchema.validateAsync(req.body);

		const user = await authService.register(req.body);
		res.status(201).json(user);
	} catch (err) {
		next(err);
	}
};

export const login = async (req, res, next) => {
	try {
		await LoginSchema.validateAsync(req.body);

		const data = await authService.login(req.body);
		res.json(data);
	} catch (err) {
		next(err);
	}
};
